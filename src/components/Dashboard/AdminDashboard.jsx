import { useState, useContext } from "react"
import Header from "../Others/Header"
import Alltask from "../Others/Alltask"
import { AuthContext } from "../../context/AuthContext"

const AdminDashboard = ({ onLogout }) => {
    const authData = useContext(AuthContext);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        assignTo: "",
        category: ""
    });
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title || !formData.description || !formData.date || !formData.assignTo || !formData.category) {
            setMessage("Please fill all fields");
            return;
        }

        // Get current employees from localStorage
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        
        // Find employee by first name
        const employeeIndex = employees.findIndex(emp => 
            emp.firstName.toLowerCase() === formData.assignTo.toLowerCase()
        );

        if (employeeIndex === -1) {
            setMessage("Employee not found");
            return;
        }

        // Create new task
        const newTask = {
            active: false,
            newTask: true,
            completed: false,
            title: formData.title,
            description: formData.description,
            date: formData.date,
            category: formData.category
        };

        // Add task to employee
        employees[employeeIndex].tasks.push(newTask);
        
        // Update taskCount
        employees[employeeIndex].taskCount.newTask += 1;

        // Save back to localStorage
        localStorage.setItem("employees", JSON.stringify(employees));

        // Refresh context to update all components
        if (authData?.refreshData) {
            authData.refreshData();
        }

        setMessage(`Task assigned to ${employees[employeeIndex].firstName} successfully!`);
        setFormData({
            title: "",
            description: "",
            date: "",
            assignTo: "",
            category: ""
        });

        // Clear message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
    };

    return (
        <div className="h-screen w-full p-10 bg-black text-white overflow-auto">
            <Header data={{ firstName: "Admin" }} onLogout={onLogout} />

            <div className="mt-10 flex gap-10">
                {/* Form Section */}
                <div className="flex-1">
                    <div className="bg-gray-900 p-8 rounded-lg">
                        <h2 className="text-2xl font-bold mb-6 text-green-400">Create & Assign Task</h2>
                        
                        {message && (
                            <div className={`p-3 rounded mb-4 ${message.includes("successfully") ? "bg-green-600" : "bg-red-600"}`}>
                                {message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="flex flex-col">
                                <h3 className="mb-2 font-semibold">Task Title</h3>
                                <input 
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="bg-white text-black caret-black px-3 py-2 rounded border placeholder-gray-600 w-full focus:outline-none focus:ring-2 focus:ring-green-500" 
                                    style={{ color: '#000', caretColor: '#000' }}
                                    type="text" 
                                    placeholder="Enter task title" 
                                />
                            </div>

                            <div className="flex flex-col">
                                <h3 className="mb-2 font-semibold">Description</h3>
                                <textarea 
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="bg-white text-black caret-black px-3 py-2 rounded border placeholder-gray-600 w-full focus:outline-none focus:ring-2 focus:ring-green-500 resize-none h-24" 
                                    style={{ color: '#000', caretColor: '#000' }}
                                    placeholder="Enter task details"
                                ></textarea>
                            </div>

                            <div className="flex flex-col">
                                <h3 className="mb-2 font-semibold">Due Date</h3>
                                <input 
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="bg-white text-black caret-black px-3 py-2 rounded border w-full focus:outline-none focus:ring-2 focus:ring-green-500" 
                                    style={{ color: '#000', caretColor: '#000' }}
                                    type="date" 
                                />
                            </div>

                            <div className="flex flex-col">
                                <h3 className="mb-2 font-semibold">Assign To (Employee Name)</h3>
                                <select 
                                    name="assignTo"
                                    value={formData.assignTo}
                                    onChange={handleChange}
                                    className="bg-white text-black caret-black px-3 py-2 rounded border w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                                    style={{ color: '#000' }}
                                >
                                    <option value="">Select an employee</option>
                                    {authData?.employees?.map(emp => (
                                        <option key={emp.id} value={emp.firstName}>
                                            {emp.firstName} ({emp.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex flex-col">
                                <h3 className="mb-2 font-semibold">Category</h3>
                                <select 
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="bg-white text-black caret-black px-3 py-2 rounded border w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                                    style={{ color: '#000' }}
                                >
                                    <option value="">Select category</option>
                                    <option value="Development">Development</option>
                                    <option value="Frontend">Frontend</option>
                                    <option value="Backend">Backend</option>
                                    <option value="Design">Design</option>
                                    <option value="Testing">Testing</option>
                                    <option value="Documentation">Documentation</option>
                                </select>
                            </div>

                            <button 
                                type="submit"
                                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded mt-6 transition-colors"
                            >
                                Assign Task
                            </button>
                        </form>
                    </div>
                </div>

                {/* All Tasks Section */}
                <div className="flex-1">
                    <Alltask />
                </div>
            </div>
        </div>
    )
}
export default AdminDashboard