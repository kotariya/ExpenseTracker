import Sidebar from "../components/Sidebar"
import { Outlet } from "react-router-dom"
const Layout = () => {
    return(
        <div className="flex min-h-screen theme">
            <Sidebar/>
            <main className="flex-1 bg-white dark:bg-slate-950">
                <Outlet/>
            </main>
        </div>
    )
}
export default Layout