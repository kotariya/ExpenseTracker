import { useNavigate } from "react-router-dom";
const TransactionTable = ({ data,onView }) => {

  const navigate = useNavigate()
  return (
    <table className="w-full">

      <thead className="bg-blue-200/40 dark:bg-slate-950">

        <tr className="text-left">

          <th className="px-6 py-4">Title</th>

          <th>Category</th>

          <th>Date</th>

          <th>Amount</th>

          <th className="text-center">More</th>

        </tr>

      </thead>

      <tbody>
        {data?.length ? (
          data.map((t) => (
            <tr
              key={t.id}
              className="border-t border-slate-800 hover:bg-blue-100/20 dark:hover:bg-slate-800 transition"
            >

              <td className="pl-3 py-5">{t.title}</td>

              <td>{t.Category}</td>

              <td >{t.date}</td>

              <td className={t.type === "Expense"? "text-red-600 font-semibold": "text-green-600 font-semibold"}>
                {t.type==="Expense"? "-":"+"} ₹{t.amount}
              </td>

              <td className="text-center" >
                <button onClick={()=>onView(t.id)}>
                •••
                </button>
              </td>

            </tr>
          ))
        ) : (
          <tr>

            <td
              colSpan="5"
              className="py-20 text-center text-slate-500"
            >

              No transactions yet.

            </td>

          </tr>
        )}

      </tbody>

    </table>
  );
};

export default TransactionTable;