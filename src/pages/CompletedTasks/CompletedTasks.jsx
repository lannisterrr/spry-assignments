import TaskList from "../../components/TaskList/TaskList";

const CompletedTasks = () => {
    return (
        <div>
            <div className={`px-5 md:px-24 py-10 pb-24`}>
                <div className="text-center pb-4">
                    <h3 className="text-3xl font-bold">Completed Tasks</h3>
                </div>
                <hr />
                <TaskList showSummary={false} onlyCompleted={true} showAddBtn={false} />
            </div>
        </div>
    );
}

export default CompletedTasks;
