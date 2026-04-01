import { 
  FiHome, 
  FiCreditCard, 
  FiPieChart, 
  FiTarget, 
  FiBarChart2 
} from "react-icons/fi";
import { NavLink, Link } from "react-router-dom";

export default function Sidebar({ isOpen, setIsOpen }) {

  const menuItems = [
    { name: "Dashboard", icon: <FiHome />, to:"/" },
    { name: "Transactions", icon: <FiCreditCard />, to:"/transactions" },
    { name: "Budgets", icon: <FiPieChart /> , to:"/budgets"},
    { name: "Savings", icon: <FiTarget />, to:"/savings"},
    { name: "Reports", icon: <FiBarChart2 />, to:"/reports"},
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-gray-100 shadow-md z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:shadow-none`}
      >
        {/* Logo Section */}
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            F
          </div>
          <span className="ml-3 text-gray-800 font-semibold text-lg tracking-wide">
            Finova
          </span>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-1">
    
              
{menuItems.map((item, index) => (
            <NavLink
            onClick={()=> setIsOpen(false)}
              key={item.name} to={item.to}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg
              w-full text-left text-sm font-medium transition
              ${index === 0 
                ? "bg-blue-50 text-blue-600" 
                : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
            

  
        </nav>
      </aside>

      {/* Overlay (Mobile Only) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0  z-40 md:hidden"
        />
      )}
    </>
  );
}