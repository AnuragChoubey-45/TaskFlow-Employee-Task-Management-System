import { useState, useMemo, useContext } from 'react'
import Login from './components/Auth/login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard.jsx'
import AdminDashboard from './components/Dashboard/AdminDashboard.jsx'
import { AuthContext } from './context/AuthContext.jsx'

function App() {
  const [user, setuser] = useState(() => {
    if (typeof window === 'undefined') return null;
    const storedUser = localStorage.getItem('loggedInuser');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const authdata = useContext(AuthContext);

  const loggedInuserdata = useMemo(() => {
    if (!user?.role || user.role !== 'employee' || !authdata?.employees) {
      return null;
    }
    return authdata.employees.find((e) => e.email === user.data?.email);
  }, [user, authdata]);

  console.log('loggedInuserdata:', loggedInuserdata);
  console.log(authdata?.employees);

  const handlelogin = (email, password) => {
    if (email === "admin@me.com" && password == '123') {
      setuser({ role: 'admin' });

      localStorage.setItem(
        'loggedInuser',
        JSON.stringify({ role: 'admin' }) // ✅ add this
      );
    }

    else if (authdata?.employees) {
      const employee = authdata.employees.find(
        (e) => email == e.email && e.password == password
      );

      if (employee) {
        const loggedIn = { role: 'employee', data: employee };
        setuser(loggedIn);

        localStorage.setItem('loggedInuser', JSON.stringify(loggedIn));
      } else {
        alert('Invalid credentials');
      }
    }

    else {
      alert('Invalid credentials');
    }
  }

  const handlelogout = () => {
    localStorage.removeItem('loggedInuser');
    setuser(null);
  }
  return (
    <>
      {!user ? <Login handlelogin={handlelogin} /> : ""}

      {user?.role === 'admin' ? (
        <AdminDashboard onLogout={handlelogout} />
      ) : user?.role === 'employee' && loggedInuserdata ? (
        <EmployeeDashboard data={loggedInuserdata} onLogout={handlelogout} />
      ) : null}
    </>
  )
}

export default App