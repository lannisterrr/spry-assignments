import TaskList from "../../components/TaskList/TaskList";

const AllTasks = () => {
    return (
        <div>
            <div className={`px-5 md:px-24 py-10 pb-24`}>
                <div className="text-center pb-4">
                    <h3 className="text-3xl font-bold">All Tasks</h3>
                </div>
                <hr />
                <TaskList showSummary={false} onlyCompleted={false} showAddBtn={true} />
            </div>
        </div>
    );
}

export default AllTasks;
