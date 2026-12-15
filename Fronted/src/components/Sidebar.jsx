// import { Link, useLocation } from "react-router-dom"
// import Transactions from "../pages/Transactions"
// import Dashboard from "../pages/Dashboard"
// import Settings from "../pages/Settings"
// import {Home, Wallet,Settings as SettingIcon,Activity  }  from 'lucide-react'
// const Sidebar = () => {
//     const location = useLocation();
//     const linkItem = (Logo,path,label) => (
//          // <div className="bg-white m-3 font-bold p-[4px]">
//             <Link to={path} className= {`block px-5 w-[80%] py-3 my-5 font-bold rounded-xl ${location.pathname == path ? "bg-purple-950   ":"text-white"
//             }`}>
//                     <Logo className="inline h-5 mr-2"/>
//                     <span>{label}</span>
//             </Link>
//         // </div>
//     )
// return(
//     <>
//         <aside className="w-[20%] border-r border-gray-700 px-5 ">
//             <section className="text-purple-600 font-bold text-xl flex my-10">
//                 <Activity className="ml-5 mr-2" />
//                 <h1 className="">ExpenseTracker</h1>
//             </section>
//             {linkItem(Home,'/','Dashboard')}
//             {linkItem(Wallet,'/transactions','Transactions')}
//             {linkItem(SettingIcon,'/settings','Settings')}
//         </aside>
//     </>
// )
// }
// export default Sidebar
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Wallet,
  SquarePlus ,
  Settings as SettingIcon,
  Activity,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    {
      icon: Home,
      label: "Dashboard",
      path: "/",
    },
    {
      icon: Wallet,
      label: "Transactions",
      path: "/transactions",
    },
    {
      icon : SquarePlus,
      label : "Add Transaction",
      path : '/addTransaction'
    },
    {
      icon: SettingIcon,
      label: "Settings",
      path: "/settings",
    },
  ];

  return (
    <aside className="hidden md:flex w-72 flex-col justify-between border-r dark:border-slate-800  dark:bg-slate-950 px-6 py-8">

      {/* Logo */}

      <div>

        <div className="flex items-center gap-3 mb-12">

          <div className="bg-blue-800 text-white dark:text-black dark:bg-violet-600 p-3 rounded-xl">

            <Activity size={22} />

          </div>

          <div>

            <h1 className="text-xl font-bold dark:text-violet-600 text-blue-800">
              ExpenseTracker
            </h1>

            <p className="text-xs dark:text-slate-400">
              Personal Finance
            </p>

          </div>

        </div>

        {/* Navigation */}

        <nav className="space-y-2">

          {links.map(({ icon: Icon, label, path }) => (

            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200

              ${
                location.pathname === path
                  ? "bg-gray-100 dark:bg-violet-600 dark:text-gray-900 dark:text-white shadow-md  dark:shadow-violet-900/40"
                  : "dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              <Icon size={20} />

              <span className="font-medium">
                {label}
              </span>

            </Link>

          ))}

        </nav>

      </div>

      {/* Bottom */}

      <div className="border-t border-slate-800 pt-6">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-blue-900 text-white dark:text-black dark:bg-violet-600 flex items-center justify-center font-bold">

            R

          </div>

          <div>

            <p className="font-medium">
              Riya
            </p>

            <p className="text-xs text-slate-400">
              Student
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;