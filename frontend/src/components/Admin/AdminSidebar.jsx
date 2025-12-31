import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBoxOpen, FaClipboardList, FaUser, FaStore, FaSignOutAlt } from "react-icons/fa";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
  };

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-gray-900 text-white flex flex-col p-6">
      {/* Logo */}
      <div className="mb-6">
        <Link to="/admin" className="text-2xl font-medium">Rabbit</Link>
      </div>

      {/* Title */}
      <h2 className="text-xl font-medium mb-6 text-center">Admin Dashboard</h2>

      {/* Navigation */}
      <nav className="flex flex-col space-y-2">
        <NavLink
          to="users"
          className={({ isActive }) =>
            isActive
              ? "bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
              : "hover:bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
          }
        >
          <FaUser />
          <span>Users</span>
        </NavLink>

        <NavLink
          to="products"
          className={({ isActive }) =>
            isActive
              ? "bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
              : "hover:bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
          }
        >
          <FaBoxOpen />
          <span>Products</span>
        </NavLink>

        <NavLink
          to="orders"
          className={({ isActive }) =>
            isActive
              ? "bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
              : "hover:bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
          }
        >
          <FaClipboardList />
          <span>Orders</span>
        </NavLink>

        <NavLink
          to=""
          className={({ isActive }) =>
            isActive
              ? "bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
              : "hover:bg-gray-700 py-3 px-4 rounded flex items-center space-x-2"
          }
        >
          <FaStore />
          <span>Shop</span>
        </NavLink>

        {/* Logout button immediately below Shop */}
       <button
  onClick={handleLogout}
  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded flex items-center justify-center space-x-2 mt-6"
>
  <FaSignOutAlt />
  <span>Logout</span>
</button>

      </nav>
    </aside>
  );
};

export default AdminSidebar;
