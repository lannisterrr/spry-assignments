const TaskCard = ({ task, onEdit, onDelete }) => {
    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
                <h2 className="card-title">{task?.title}</h2>
                <p>{task?.description}</p>
                <p><span className="font-bold">Due Date:</span> {task?.date}</p>
                <p><span className="font-bold">Status:</span> {task?.statuschange}</p>
                <div className="card-actions justify-end">
                    <button className="btn btn-sm btn-primary" onClick={() => onEdit(task)}>Edit</button>
                    <button className="btn btn-sm btn-error" onClick={() => onDelete(task?.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
