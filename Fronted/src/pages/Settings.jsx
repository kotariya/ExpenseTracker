import Navbar from "../components/Navbar";
import {
  User,
  Moon,
  Bell,
  Wallet,
  Shield,
} from "lucide-react";
import SettingRow from '../components/SettingRow'
const Settings = () => {
  return (
    <>
      <Navbar pageName="Settings" />

      <main className="p-8">

        <div className="grid gap-6">

          {/* Profile */}

          <div className="rounded-2xl border border-slate-800 dark:bg-slate-900 p-6">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-900 text-white daark:text-black dark:bg-violet-600 text-xl font-bold">

                R

              </div>

              <div>

                <h2 className="text-xl font-semibold text-blue-900 dark:text-white">
                  Riya
                </h2>

                <p className="dark:text-slate-400">
                  Student
                </p>

              </div>

            </div>

          </div>

          {/* Preferences */}

          <div className="rounded-2xl border border-slate-800 dark:bg-slate-900">

            <h2 className="border-b border-slate-800 px-6 py-4 text-lg font-semibold">
              Preferences
            </h2>

            <div className="divide-y divide-slate-800">

              <SettingRow
                icon={Moon}
                title="Appearance"
                subtitle="Dark / Light Mode"
              />

              <SettingRow
                icon={Bell}
                title="Notifications"
                subtitle="Manage reminders"
              />

              <SettingRow
                icon={Wallet}
                title="Currency"
                subtitle="INR (₹)"
              />

            </div>

          </div>

          {/* Account */}

          <div className="rounded-2xl border border-slate-800 dark:bg-slate-900">

            <h2 className="border-bz border-slate-800 px-6 py-4 text-lg font-semibold">
              Account
            </h2>

            <div className="divide-y divide-slate-800">

              <SettingRow
                icon={User}
                title="Profile"
                subtitle="Edit profile details"
              />

              <SettingRow
                icon={Shield}
                title="Privacy & Security"
                subtitle="Manage security settings"
              />

            </div>

          </div>
          <div className="rounded-2xl border border-slate-800 dark:bg-slate-900">
           
            <SettingRow icon={Shield} title="Manage Transaction" subtitle="Manage your transactions" page="manageTransaction"/>

          </div>

          {/* About */}

          <div className="rounded-2xl border border-slate-800 dark:bg-slate-900 p-6">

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

        </div>

      </main>
    </>
  );
};
export default Settings;