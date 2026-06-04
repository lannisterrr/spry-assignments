import { createContext, useEffect, useState } from 'react';

export const TaskContext = createContext(null)

const TaskProvider = ({ children }) => {
    const [taskdata, setTaskdata] = useState([])

    useEffect(() => {
        const storedData = localStorage.getItem('task-info');
        if (storedData) {
            const parsed = JSON.parse(storedData).map((task, index) => ({
                ...task,
                id: task.id || index + 1
            }))
            setTaskdata(parsed)
        }
    }, []);

    const saveTasks = (tasks) => {
        setTaskdata(tasks)
        localStorage.setItem('task-info', JSON.stringify(tasks))
    }

    const addTask = (task) => {
        const newTask = { ...task, id: Date.now() }
        saveTasks([...taskdata, newTask])
    }

    const updateTask = (id, task) => {
        const updatedTaskData = taskdata.map((value) => {
            if (value.id == id) {
                return { ...task, id }
            }
            return value
        })
        saveTasks(updatedTaskData)
    }

    const deleteTask = (id) => {
        const updatedTaskData = taskdata.filter((value) => value.id != id)
        saveTasks(updatedTaskData)
    }

    const taskInfo = {
        taskdata,
        addTask,
        updateTask,
        deleteTask
    }

    return (
        <TaskContext.Provider value={taskInfo}>
            {children}
        </TaskContext.Provider>
    );
}

export default TaskProvider;
