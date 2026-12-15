import { Search, Bell, Moon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useTheme from '../hooks/useTheme'
const Navbar = ({ pageName }) => {
  const navigate = useNavigate();
  const {theme,setTheme} = useTheme();
  return (
    <nav className="flex items-center justify-between dark:border-b dark:border-slate-800  dark:bg-slate-950 px-8 py-6">

      {/* Left */}

      <div>
        <h1 className="text-3xl font-bold tracking-tight text-blue-800 dark:text-violet-600">
          {pageName}
        </h1>

        <p className="mt-1 text-sm dark:text-slate-400">
          Track and manage your finances.
        </p>
      </div>

      {/* Right */}

      <div className="flex items-center gap-4">

        {/* Theme Button */}

        <button
          className="
            rounded-xl
            border
            dark:border-slate-700
            bg-gray-100
            dark:bg-slate-900
            p-3
            transition
            hover:border-blue-600
            hover:text-blue-400
            dark:hover:border-violet-600
            dark:hover:text-violet-400
            "
            onClick={()=>{
              theme === "dark"?setTheme("light"):setTheme("dark");
              console.log(theme)
            }}>
          <Moon size={18} />
        </button>

        {/* Notification */}

        <button
          className="
          relative
          rounded-xl
          border
          dark:border-slate-700
          bg-gray-100
          dark:bg-slate-900
            p-3
            transition
            hover:border-blue-600
            hover:text-blue-400
            dark:hover:border-violet-600
            dark:hover:text-violet-400
          "
        >
          <Bell size={18} />

          <span
            className="
              absolute
              right-2
              top-2
              h-2
              w-2
              rounded-full
              bg-blue-500
              dark:bg-violet-500
            "
          />
        </button>

        {/* Avatar */}

        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-blue-800
            text-white
            dark:text-black
            dark:bg-violet-600
            font-semibold
          " 
          onClick={()=>navigate('/settings')}
        >
          R
        </div>

      </div>
    </nav>
  );
};

export default Navbar;