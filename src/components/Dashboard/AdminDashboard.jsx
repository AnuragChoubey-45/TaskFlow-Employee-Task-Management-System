import Header from "../Others/Header"
import Alltask from "../Others/Alltask"
const AdminDashboard=({onLogout})=>{
    return (
        <div className="h-screen w-full p-10 bg-black text-white">
            <Header data={{ firstName: "Admin" }} onLogout={onLogout} />

            <div className="mt-10 flex justify-center">
                <form className="w-96 space-y-5">

                    <div className="flex flex-col">
                        <h3 className="mb-1">Task title</h3>
                        <input className="bg-white text-black px-3 py-2 rounded border placeholder-gray-600 w-full" type="text" placeholder="Enter a task" />
                    </div>

                    <div className="flex flex-col">
                        <h3 className="mb-1">Description</h3>
                        <textarea className="bg-white text-black px-3 py-2 rounded border placeholder-gray-600 w-full" placeholder="Enter details...."></textarea>
                    </div>

                    <div className="flex flex-col">
                        <h3 className="mb-1">Date</h3>
                        <input className="bg-white text-black px-3 py-2 rounded border w-full" type="date" />
                    </div>

                    <div className="flex flex-col">
                        <h3 className="mb-1">Assign </h3>
                        <input className="bg-white text-black px-3 py-2 rounded border placeholder-gray-600 w-full" type="text" placeholder="Employee Name"/>
                    </div>

                    <div className="flex flex-col">
                        <h3 className="mb-1">Category</h3>
                        <input className="bg-white text-black px-3 py-2 rounded border placeholder-gray-600 w-full" type="text" placeholder="Category" />
                    </div>
                    <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded mt-4">
                        Create Task
                    </button>
                    {<Alltask/>}

                </form>
            </div>
        </div>
    )
}
export default AdminDashboard