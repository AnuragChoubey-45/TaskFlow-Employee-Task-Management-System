import { useState } from "react";

function AcceptedTask({ data, employeeEmail, onTaskUpdate }) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState(null);

    const handleComplete = () => {
        setIsProcessing(true);
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        const employee = employees.find(emp => emp.email === employeeEmail);
        
        if (employee) {
            const taskIndex = employee.tasks.findIndex(t => t.title === data.title && t.active);
            if (taskIndex !== -1) {
                employee.tasks[taskIndex].active = false;
                employee.tasks[taskIndex].completed = true;
                employee.taskCount.active = Math.max(0, employee.taskCount.active - 1);
                employee.taskCount.completed += 1;
                localStorage.setItem("employees", JSON.stringify(employees));
                setStatus("completed");
                onTaskUpdate?.();
            }
        }
        setIsProcessing(false);
    };

    const handleReject = () => {
        setIsProcessing(true);
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        const employee = employees.find(emp => emp.email === employeeEmail);
        
        if (employee) {
            employee.tasks = employee.tasks.filter(t => !(t.title === data.title && t.active));
            employee.taskCount.active = Math.max(0, employee.taskCount.active - 1);
            localStorage.setItem("employees", JSON.stringify(employees));
            setStatus("rejected");
            onTaskUpdate?.();
        }
        setIsProcessing(false);
    };

    return (
        <div>
            <div className="shrink-0 h-full w-72 p-5 bg-blue-400 rounded-xl">
                <div className="flex justify-between items-center">
                    <h3 className="bg-blue-600 px-3 text-sm py-1 rounded text-white font-semibold">{data.category}</h3>
                    <h4 className="text-base font-semibold">{data.date}</h4>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-gray-900">{data.title}</h2>
                <p className="text-sm mt-4 text-gray-800">{data.description}</p>
                <div className="mt-4">
                    {status === "completed" ? (
                        <div className="text-white font-semibold bg-green-600 px-3 py-2 rounded text-center">
                            Completed
                        </div>
                    ) : status === "rejected" ? (
                        <div className="text-white font-semibold bg-red-600 px-3 py-2 rounded text-center">
                            Rejected
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <button 
                                onClick={handleComplete}
                                disabled={isProcessing}
                                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-3 py-1 rounded font-semibold transition-colors flex-1"
                            >
                                Complete
                            </button>
                            <button 
                                onClick={handleReject}
                                disabled={isProcessing}
                                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-1 rounded font-semibold transition-colors flex-1"
                            >
                                Reject
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
export default AcceptedTask;