import Header from "../Others/Header.jsx"
import TaskNumbers from "../Others/TaskNumbers.jsx"
import TaskList from "../TaskList/TaskList.jsx";
const EmployeeDashboard=({data, onLogout})=>{
    return (
        <div className="p-10 bg-[#1C1C1C] h-screen">
            <Header data={data} onLogout={onLogout}/>
            <TaskNumbers data={data}/>
            <TaskList data={data}/>
        </div>

    )
}
export default EmployeeDashboard;