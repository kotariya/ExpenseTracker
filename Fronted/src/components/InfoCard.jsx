const InfoCard = ({ icon: Icon, title, value }) => {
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

          <h4 className="mt-1 font-semibold">
            {value}
          </h4>

        </div>

      </div>

    </div>
  );
};
export default InfoCard