import { useContext } from "react";
import { toast } from "react-toastify";
import { TaskContext } from "../../provider/TaskProvider";

const TaskForm = ({ task, onClose }) => {
    const { addTask, updateTask } = useContext(TaskContext)

    const handleFormSubmit = (e) => {
        e.preventDefault()
        const form = e.target;
        const title = form.title.value;
        const description = form.description.value;
        const date = form.date.value;
        const statuschange = form.statuschange.value;

        const definedTask = {
            title, description, date, statuschange
        }

        if (task?.id) {
            updateTask(task.id, definedTask)
            toast('Task updated successfully')
        }
        else {
            addTask(definedTask)
            toast('Task has been added successfully')
        }

        onClose()
    }

    return (
        <dialog className="modal modal-open">
            <div className="modal-box bg-base-200">
                <h3 className="text-center pb-4 text-2xl font-semibold">{task?.id ? 'Edit Task' : 'Add Task'}</h3>
                <hr />
                <form onSubmit={handleFormSubmit}>
                    <div className="py-4 space-y-3">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Title</span>
                            </label>
                            <input type="text" placeholder="Title of task" name="title" defaultValue={task?.title} className="input input-bordered w-full" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Description</span>
                            </label>
                            <input type="text" placeholder="Description" name="description" defaultValue={task?.description} className="input input-bordered w-full" />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Due Date</span>
                            </label>
                            <input type="date" name="date" defaultValue={task?.date} className="input input-bordered w-full" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Status</span>
                            </label>
                            <select className="select select-accent w-full" name="statuschange" defaultValue={task?.statuschange || 'Pending'} required>
                                <option value={`Pending`}>Pending</option>
                                <option value={`Progress`}>In Progress</option>
                                <option value={`Completed`}>Completed</option>
                            </select>
                        </div>
                    </div>
                    <div className="modal-action">
                        <button className="btn btn-primary" type="submit">Save</button>
                        <button className="btn" type="button" onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button onClick={onClose}>close</button>
            </form>
        </dialog>
    );
}

export default TaskForm;
