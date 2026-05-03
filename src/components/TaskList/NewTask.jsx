import { useState } from "react";

function NewTask({ data, employeeEmail, onTaskUpdate }) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState(null);

    const handleAccept = () => {
        setIsProcessing(true);
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        const employee = employees.find(emp => emp.email === employeeEmail);
        
        if (employee) {
            const taskIndex = employee.tasks.findIndex(t => t.title === data.title && t.newTask);
            if (taskIndex !== -1) {
                employee.tasks[taskIndex].newTask = false;
                employee.tasks[taskIndex].active = true;
                employee.taskCount.newTask = Math.max(0, employee.taskCount.newTask - 1);
                employee.taskCount.active += 1;
                localStorage.setItem("employees", JSON.stringify(employees));
                setStatus("accepted");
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
            employee.tasks = employee.tasks.filter(t => !(t.title === data.title && t.newTask));
            employee.taskCount.newTask = Math.max(0, employee.taskCount.newTask - 1);
            localStorage.setItem("employees", JSON.stringify(employees));
            setStatus("rejected");
            onTaskUpdate?.();
        }
        setIsProcessing(false);
    };

    return (
        <div>
            <div className="shrink-0 h-full w-72 p-5 bg-red-400 rounded-xl">
                <div className="flex justify-between items-center">
                    <h3 className="bg-red-600 px-3 text-sm py-1 rounded text-white font-semibold">{data.category}</h3>
                    <h4 className="text-base font-semibold">{data.date}</h4>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-gray-900">{data.title}</h2>
                <p className="text-sm mt-4 text-gray-800">{data.description}</p>
                <div className="mt-4">
                    {status === "accepted" ? (
                        <div className="text-white font-semibold bg-green-600 px-3 py-2 rounded text-center">
                            Accepted
                        </div>
                    ) : status === "rejected" ? (
                        <div className="text-white font-semibold bg-red-600 px-3 py-2 rounded text-center">
                            Rejected
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <button 
                                onClick={handleAccept}
                                disabled={isProcessing}
                                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-3 py-1 rounded font-semibold transition-colors flex-1"
                            >
                                Accept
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
export default NewTask;