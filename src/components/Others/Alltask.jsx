import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const Alltask = () => {
    const authData = useContext(AuthContext);

    // Flatten all tasks from all employees
    const allTasks = authData?.employees?.flatMap(employee =>
        employee.tasks.map(task => ({
            ...task,
            employeeName: employee.firstName,
            employeeId: employee.id
        }))
    ) || [];

    return (
        <div className="bg-black p-5 rounded mt-5 h-40 overflow-auto">
            {allTasks.map((task, index) => (
                <div
                    key={`${task.employeeId}-${index}`}
                    className={`mb-2 py-2 px-4 flex justify-between rounded ${
                        task.active
                            ? "bg-blue-400"
                            : task.completed
                            ? "bg-green-400"
                            : "bg-red-400"
                    }`}
                >
                    <h2>{task.employeeName}</h2>
                    <h3>{task.title}</h3>
                    <h5>
                        {task.active
                            ? "Active"
                            : task.completed
                            ? "Completed"
                            : "New Task"}
                    </h5>
                </div>
            ))}
        </div>
    );
};

export default Alltask;