import {ChevronRight} from 'lucide-react'
import { useNavigate } from "react-router-dom";

const SettingRow = ({ icon : Icon, title, subtitle,page="/settings" }) => {
  const navigate = useNavigate();
  return (
    <button className="flex w-full items-center justify-between px-6 py-5 transition hover:bg-gray-100 dark:hover:bg-slate-800" onClick={()=>navigate(`/${page}`)}>

      <div className="flex items-center gap-4">

        <div className="rounded-lg bg-gray-200 dark:bg-slate-800 p-3">

          <Icon className="text-blue-900 dark:text-violet-400" size={20} />

        </div>

        <div className="text-left">

          <p className="font-medium">
            {title}
          </p>

          <p className="text-sm dark:text-slate-400">
            {subtitle}
          </p>

        </div>

      </div>

      <ChevronRight
        size={20}
        className="text-slate-500"
      />

    </button>
  );
};

export default SettingRow;