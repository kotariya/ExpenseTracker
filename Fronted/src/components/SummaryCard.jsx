import { TrendingDown, TrendingUp } from "lucide-react";
const SummaryCard = ({ title, amount, icon: Icon, data, lastdata }) => {
  // console.log(data)
  let per = 0
  if (lastdata !== 0) {
    per = ((data - lastdata) / lastdata) * 100
  }
  return (
    <div className="rounded-2xl border bg-white border-blue-200 dark:border-slate-800 dark:bg-slate-900 p-6 hover:bg-slate-100 dark:hover:border-violet-600 hover:bg-slate-900 transition">

      <div className="flex justify-between items-start">

        <div>

          <p className="text-sm font-bold dark:text-slate-400">
            {title}
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            {amount.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR"
            })}
          </h2>

          <div className="mt-4 flex items-center gap-2 text-sm ">
            <p className={
              (
                (title === "Expense" && per < 0) ||
                (title !== "Expense" && per > 0)
              )
                ? "text-green-600 dark:text-emerald-400"
                : "text-red-500"
            }>
              {lastdata === 0 ?
                ("No Last Month Data")
                :
                ( per >= 0 ?
                  (<TrendingUp size={16} className="inline" />)
                  :
                  (<>
                    <TrendingDown size={16} className="inline" /> 
                    {Math.abs(per).toFixed(2)} % This Month
                  </>
                  )
                )
              }
            </p>
          </div>

        </div>

        <div className="rounded-xl bg-blue-400/40 dark:bg-violet-600/20 p-3">

          <Icon className="text-blue-500 dark:text-violet-400" />

        </div>

      </div>

    </div>
  );
};

export default SummaryCard;