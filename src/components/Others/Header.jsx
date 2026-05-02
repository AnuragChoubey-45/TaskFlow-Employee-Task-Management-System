import { useNavigate } from "react-router-dom"; // Import useNavigate for routing

const Header=({data, onLogout})=>{
    console.log("Header data:", data);
    const username = data ? data.firstName : "abs";
    const navigate = useNavigate(); // Initialize navigation hook
    
     // Logout function: delegate to parent then navigate to login
     const logoutUser=()=>{
         if(typeof onLogout === 'function') onLogout();
         navigate('/login');
     }
    return (
        <div className="flex items-end justify-between"> 
            <h1 className="text-2xl font-medium">Hello <br /><span className="text-3xl font-semibold"> {username} 🙌</span></h1>
            <button onClick={logoutUser} className="bg-red-500 text-lg font-medium text-white px-5 py-2 rounded-small">Log Out</button>
        </div>
    )
}
export default Header;