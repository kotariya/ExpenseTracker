const EditInfoCard = ({ icon: Icon, title, value, action, x }) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">

      <div className="flex items-center gap-3">

        <div className="rounded-lg bg-violet-600/20 p-2">

          <Icon
            size={18}
            className="text-violet-400"
          />

        </div>

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <input
           value={value} 
           onChange={(e)=>action((pre)=> ({...pre,[x] : e.target.value}))} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-1 outline-none transition focus:border-violet-500"/>

        </div>

      </div>

    </div>
  );
};
export default EditInfoCard