import { useContext, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { TaskContext } from "../../provider/TaskProvider";
import TaskCard from "../TaskCard/TaskCard";
import TaskForm from "../TaskForm/TaskForm";

const TaskList = ({ onlyCompleted = false, showSummary = false, showAddBtn = true }) => {
    const { taskdata, deleteTask } = useContext(TaskContext)
    const [chooseStatus, setChooseStatus] = useState(6)
    const [sortByDate, setSortByDate] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editTask, setEditTask] = useState(null)

    const pendingCount = taskdata.filter((value) => value.statuschange == 'Pending').length
    const progressCount = taskdata.filter((value) => value.statuschange == 'Progress').length
    const completedCount = taskdata.filter((value) => value.statuschange == 'Completed').length

    const filteredTasks = useMemo(() => {
        let list = [...taskdata]

        if (onlyCompleted) {
            list = list.filter((value) => value.statuschange == 'Completed')
        }
        else if (chooseStatus !== 6 && chooseStatus !== '6') {
            list = list.filter((value) => value.statuschange == chooseStatus)
        }

        if (sortByDate === 'asc') {
            list.sort((a, b) => new Date(a.date) - new Date(b.date))
        }
        else if (sortByDate === 'desc') {
            list.sort((a, b) => new Date(b.date) - new Date(a.date))
        }

        return list
    }, [taskdata, onlyCompleted, chooseStatus, sortByDate])

    const handleEdit = (task) => {
        setEditTask(task)
        setShowForm(true)
    }

    const handleDelete = (id) => {
        deleteTask(id)
        toast('Task deleted successfully')
    }

    const handleAdd = () => {
        setEditTask(null)
        setShowForm(true)
    }

    const handleCloseForm = () => {
        setShowForm(false)
        setEditTask(null)
    }

    return (
        <div>
            {
                showSummary &&
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-6">
                    <div className="stat bg-base-200 rounded-box">
                        <div className="stat-title">Pending</div>
                        <div className="stat-value text-warning">{pendingCount}</div>
                    </div>
                    <div className="stat bg-base-200 rounded-box">
                        <div className="stat-title">In Progress</div>
                        <div className="stat-value text-info">{progressCount}</div>
                    </div>
                    <div className="stat bg-base-200 rounded-box">
                        <div className="stat-title">Completed</div>
                        <div className="stat-value text-success">{completedCount}</div>
                    </div>
                </div>
            }

            {
                showAddBtn &&
                <div className="pb-4">
                    <button className="btn btn-primary" onClick={handleAdd}>Add Task</button>
                </div>
            }

            {
                !onlyCompleted &&
                <div className="py-5 grid grid-cols-1 md:grid-cols-2 justify-between gap-4">
                    <div>
                        <select className="select select-info w-full max-w-xs" value={chooseStatus} onChange={(e) => setChooseStatus(e.target.value)}>
                            <option value={6}>Choose Status</option>
                            <option value={`Pending`}>Pending</option>
                            <option value={`Progress`}>In Progress</option>
                            <option value={`Completed`}>Completed</option>
                        </select>
                    </div>
                    <div>
                        <select className="select select-info w-full max-w-xs" value={sortByDate} onChange={(e) => setSortByDate(e.target.value)}>
                            <option value="">Sort by Due Date</option>
                            <option value="asc">Due Date (Oldest)</option>
                            <option value="desc">Due Date (Newest)</option>
                        </select>
                    </div>
                </div>
            }

            {
                onlyCompleted &&
                <div className="py-5">
                    <select className="select select-info w-full max-w-xs" value={sortByDate} onChange={(e) => setSortByDate(e.target.value)}>
                        <option value="">Sort by Due Date</option>
                        <option value="asc">Due Date (Oldest)</option>
                        <option value="desc">Due Date (Newest)</option>
                    </select>
                </div>
            }

            <hr />

            {
                (filteredTasks?.length <= 0) &&
                <div className="py-10">
                    <div className="text-center pb-4">
                        <h3 className="text-3xl text-red-600 font-bold">No Task Found, Add task then come here..</h3>
                    </div>
                    <hr />
                </div>
            }

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-6">
                {
                    filteredTasks?.map((task) => {
                        return <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    })
                }
            </div>

            {
                showForm &&
                <TaskForm key={editTask?.id || 'new'} task={editTask} onClose={handleCloseForm} />
            }
        </div>
    );
}

export default TaskList;
