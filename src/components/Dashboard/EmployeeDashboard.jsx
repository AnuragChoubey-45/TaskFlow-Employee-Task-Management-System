import { useState, useEffect } from "react";
import Header from "../Others/Header.jsx"
import TaskNumbers from "../Others/TaskNumbers.jsx"
import TaskList from "../TaskList/TaskList.jsx";

const EmployeeDashboard = ({ data, onLogout }) => {
    const [employeeData, setEmployeeData] = useState(data);

    const refreshData = () => {
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        const currentEmployee = employees.find(emp => emp.email === data.email);
        if (currentEmployee) {
            setEmployeeData(currentEmployee);
        }
    };

    useEffect(() => {
        refreshData();

        // Set up interval to check for updates every 2 seconds
        const interval = setInterval(refreshData, 2000);
        
        return () => clearInterval(interval);
    }, [data.email]);

    return (
        <div className="p-10 bg-[#1C1C1C] h-screen overflow-auto">
            <Header data={employeeData} onLogout={onLogout} />
            <TaskNumbers data={employeeData} />
            <TaskList data={employeeData} onTaskUpdate={refreshData} />
        </div>
    )
}
export default EmployeeDashboard;