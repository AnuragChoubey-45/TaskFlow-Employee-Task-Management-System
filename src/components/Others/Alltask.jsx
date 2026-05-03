import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const Alltask = () => {
    const authData = useContext(AuthContext);

    // Flatten all tasks from all employees
    const allTasks = authData?.employees?.flatMap(employee =>
        employee.tasks.map(task => ({
            ...task,
            employeeName: employee.firstName,
            employeeId: employee.id,
            employeeEmail: employee.email
        }))
    ) || [];

    const taskStats = {
        new: allTasks.filter(t => t.newTask).length,
        active: allTasks.filter(t => t.active).length,
        completed: allTasks.filter(t => t.completed).length,
        total: allTasks.length
    };

    return (
        <div className="bg-gray-900 p-5 rounded-lg h-full flex flex-col">
            <h2 className="text-xl font-bold text-white mb-4">All Tasks Overview</h2>
            
            {/* Stats */}
            <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="bg-red-600 p-3 rounded text-center">
                    <p className="text-2xl font-bold text-white">{taskStats.new}</p>
                    <p className="text-xs text-gray-200">New Tasks</p>
                </div>
                <div className="bg-blue-600 p-3 rounded text-center">
                    <p className="text-2xl font-bold text-white">{taskStats.active}</p>
                    <p className="text-xs text-gray-200">Active</p>
                </div>
                <div className="bg-green-600 p-3 rounded text-center">
                    <p className="text-2xl font-bold text-white">{taskStats.completed}</p>
                    <p className="text-xs text-gray-200">Completed</p>
                </div>
                <div className="bg-yellow-600 p-3 rounded text-center">
                    <p className="text-2xl font-bold text-white">{taskStats.total}</p>
                    <p className="text-xs text-gray-200">Total</p>
                </div>
            </div>

            {/* Tasks List */}
            <div className="flex-1 overflow-y-auto space-y-2">
                {allTasks.length === 0 ? (
                    <p className="text-gray-400 text-center py-10">No tasks created yet</p>
                ) : (
                    allTasks.map((task, index) => (
                        <div
                            key={`${task.employeeId}-${index}`}
                            className={`p-3 rounded text-sm ${
                                task.newTask
                                    ? "bg-red-600"
                                    : task.active
                                    ? "bg-blue-600"
                                    : "bg-green-600"
                            }`}
                        >
                            <div className="flex justify-between items-start gap-2">
                                <div className="flex-1">
                                    <p className="font-semibold text-white">{task.title}</p>
                                    <p className="text-xs text-gray-100 mt-1">👤 {task.employeeName}</p>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block bg-black bg-opacity-30 px-2 py-1 rounded text-xs font-semibold text-white">
                                        {task.newTask ? "New" : task.active ? "Active" : "Done"}
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-gray-200 mt-2">{task.date}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Alltask;