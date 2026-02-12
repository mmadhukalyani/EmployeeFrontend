import { Link, useNavigate } from "react-router-dom";

function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-blue-600 font-bold text-xl">
        Hiring System
      </h1>

      <div className="space-x-6">
        {role === "candidate" && (
          <>
            <Link to="/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>
          </>
        )}

        {role === "employee" && (
          <>
            <Link to="/employee-dashboard" className="hover:text-blue-600">
              Employee Dashboard
            </Link>
          </>
        )}

        <button
          onClick={handleLogout}
          className="text-red-500 hover:text-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
