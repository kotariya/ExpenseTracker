import Navbar from "../components/Navbar"
import SettingRow from "../components/SettingRow"
import useOperation from "../hooks/useOperation"
const ManageTransaction = () => {
    const {deleteAll} = useOperation();
    return (
        <>
            <Navbar pageName={"Manage Transaction"} />
            <main className="p-8 space-y-8 flex flex-col justify-center items-center">
                <div  className="rounded-2xl border border-slate-800 dark:bg-red-900 p-6 font-bold w-[50%] flex justify-center items-center" onClick={deleteAll}>
                    <button>Delete All Transactions</button>
                </div>

                <div className="w-[100%] rounded-2xl border border-slate-800 dark:bg-slate-900 p-6">

                    <h2 className="text-lg font-semibold">
                        About
                    </h2>

                    <p className="mt-2 text-sm dark:text-slate-400">
                        Expense Tracker v1.0
                    </p>

                    <p className="mt-1 text-sm dark:text-slate-500">
                        Built with React + Tailwind CSS
                    </p>

                </div>
            </main>
        </>
    )
}
export default ManageTransaction