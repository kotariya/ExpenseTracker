import { useMemo } from "react";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import {
  Wallet,
  BanknoteArrowDown ,
  BanknoteArrowUp ,
  PiggyBank,
} from "lucide-react";
import TransactionTable from '../components/TransactionTable'
import useTransactions from "../hooks/useTransactions";
import { useNavigate } from "react-router-dom";
import CategoryPiechart from "../components/CategoryPieChart";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
const Dashboard = () => {
  const navigate = useNavigate();
  const { transactions, setTransactions } = useTransactions()
  const { totalIncome, totalExpense, totalBalance, Monthly } = useMemo(() => {
    let income = 0, exp = 0;
    let Monthly = { income: 0, expense: 0, lastincome: 0, lastexpense: 0 }
    let date = new Date();
    let m1 = date.getMonth()
    let y1 = date.getFullYear()
    const previousMonth = new Date();
    previousMonth.setMonth(previousMonth.getMonth() - 1);

    transactions.forEach((t) => {
      let d2 = new Date(t.date)
      let m2 = d2.getMonth() 
      let y2 = d2.getFullYear()
      if (m1 === m2 && y1 === y2) {
        t.type === "Expense" ? Monthly.expense += t.amount : Monthly.income += t.amount
      }

      if(
        d2.getMonth() === previousMonth.getMonth() &&
        d2.getFullYear() === previousMonth.getFullYear()
      ){
          t.type === "Expense" ? Monthly.lastexpense += t.amount : Monthly.lastincome += t.amount
        }
      t.type === "Expense" ? exp += t.amount : income += t.amount
    })
    return { totalIncome: income, totalExpense: exp, totalBalance: income - exp, Monthly: Monthly }
  }, [transactions])
  return (
    <>
      <Navbar pageName="Dashboard" />
      {
        transactions.length === 0 ? 
        <main  className="p-8 space-y-8 flex justify-center items-center">
          <div className="bg-white dark:bg-slate-500/30 rounded-lg h-100 w-100 flex justify-center items-center text-xl font-extrabold font-['Roboto']">
            Add Yoour First Transaction
          </div>
        </main>
        :
      <main className="p-8 space-y-8">

        {/* Summary Cards */}

        <section className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-3 gap-6">

          <SummaryCard
            title="Total Balance"
            amount={totalBalance}
            icon={Wallet}
            data={Monthly.income - Monthly.expense}
            lastdata={Monthly.lastincome - Monthly.lastexpense}
            />

          <SummaryCard
            title="Income"
            amount={totalIncome}
            icon={BanknoteArrowDown }
            data={Monthly.income}
            lastdata={Monthly.lastincome}
            />
          <SummaryCard
            title="Expense"
            amount={totalExpense}
            icon={BanknoteArrowUp }
            data={Monthly.expense}
            lastdata={Monthly.lastexpense}
            />

        </section>
        {/* Charts */}

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-white dark:bg-slate-900 p-6">

            <div className="flex justify-between items-center">

              <h2 className="text-xl font-semibold">
                Monthly Expenses
              </h2>

            </div>

            <div className="mt-6 flex h-80 items-center justify-center rounded-xl border-2 border-dashed p-2 border-slate-700 text-slate-500">

              <IncomeExpenseChart />

            </div>

          </div>

          <div className="rounded-2xl border bg-white dark:border-slate-800 dark:bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              Spending Categories
            </h2>

            <div className="mt-6 flex h-80 items-center justify-center rounded-xl border-2 border-dashed border-slate-700">
              <CategoryPiechart />
            </div>

          </div>

        </section>

        {/* Recent Transactions */}

        <section className="rounded-2xl border border-slate-800 bg-white dark:bg-slate-900 p-6">

          <div className="flex justify-between items-center">

            <h2 className="text-xl font-semibold">
              Recent Transactions
            </h2>

            <button className="rounded-lg dark:bg-violet-600 px-5 py-2 hover:bg-slate-200 dark:hover:bg-violet-500 transition border border-gray-300" onClick={() => navigate('/transactions')}>
              View All
            </button>

          </div>
          <div className="mt-6 flex items-center justify-center rounded-xl">
            <TransactionTable data={[...transactions].sort((a,b)=>new Date(b.date) - new Date(a.date)).slice(0, 5)} />
          </div>

        </section>

      </main>
  }
    </>
  );
};

export default Dashboard;