import AcceptedTask from "./AcceptTask"
import NewTask from "./NewTask"
import CompleteTask from "./CompleteTask"

const TaskList = ({ data, onTaskUpdate }) => {
    return (
        <div id="TaskList" className="h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10">
            {data.tasks && data.tasks.length > 0 ? (
                data.tasks.map((elem) => {
                    const key = `${data.email}-${elem.title}-${elem.date}`;

                    if (elem.newTask) {
                        return <NewTask key={key} data={elem} employeeEmail={data.email} onTaskUpdate={onTaskUpdate} />
                    }
                    if (elem.active) {
                        return <AcceptedTask key={key} data={elem} employeeEmail={data.email} onTaskUpdate={onTaskUpdate} />
                    }
                    if (elem.completed) {
                        return <CompleteTask key={key} data={elem} />
                    }
                    return null;
                })
            ) : (
                <div className="text-gray-400 text-center w-full">
                    <p>No tasks assigned yet</p>
                </div>
            )}
        </div>
    )
}
export default TaskList