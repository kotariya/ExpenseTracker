import {
  Wallet,
  ArrowDownCircle,
  Tag,
  Calendar,
  FileText,
} from "lucide-react";
import { useState } from "react";
import { incomeCategories,expenseCategories } from "../utils/categories";
import useTransactions from "../hooks/useTransactions";
import useOperation from '../hooks/useOperation'
const TransactionForm = () => {
  const {transactions,setTransactions} = useTransactions();
  const [type,setType] = useState("Expense");
  const {validate} = useOperation();
  const categoryOptions = type == "Expense"? expenseCategories : incomeCategories;
  const [formData,setformData] = useState({
    id : crypto.randomUUID(),
    title:"" , 
    type: "" , 
    amount : "",
    Category : "",
    date : "", 
    description : "",
  })
  const handelChange = (e) => {
    const {name,value} =  e.target;
    setformData((pre)=>({...pre,[name]:value}))
  }
  let [error,setError] = useState({})
  
  return (

    <main className="p-8">

      {/* Transaction Type */}

      <section className="rounded-3xl border dark:border-slate-800 dark:bg-slate-900 p-6">

        <h2 className="text-xl font-semibold">
          Transaction Type
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Choose whether you're adding an income or an expense.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-5">

          <button className={type === "Expense" ? "rounded-2xl p-5 transition bg-red-100 hover:bg-red-200 dark:hover:bg-violet-600/30 border-2 dark:border-violet-600 dark:bg-violet-600/20":"hover:bg-red-100 rounded-2xl border dark:border-slate-700 dark:bg-slate-950 p-5 transition dark:hover:border-emerald-500 dark:hover:bg-slate-900"} onClick={()=>setType("Expense")}>

            <ArrowDownCircle
              size={34}
              className="mx-auto text-rose-400"
            />

            <h3 className="mt-3 text-lg font-semibold">
              Expense
            </h3>

            <p className="mt-1 text-sm dark:text-slate-400">
              Record money spent
            </p>

          </button>

          <button className={type === "Income" ? "rounded-2xl p-5 transition bg-green-100 hover:bg-green-200 dark:hover:bg-violet-600/10 border-2 dark:border-violet-600 dark:bg-violet-600/20":"hover:bg-green-100 rounded-2xl border dark:border-slate-700 dark:bg-slate-950 p-5 transition dark:hover:border-emerald-500 dark:hover:bg-slate-900"} onClick={()=>setType("Income")}>

            <Wallet
              size={34}
              className="mx-auto text-emerald-400"
            />

            <h3 className="mt-3 text-lg font-semibold">
              Income
            </h3>

            <p className="mt-1 text-sm dark:text-slate-400">
              Record money received
            </p>

          </button>

        </div>

      </section>

      {/* Form */}

      <section className="mt-8 rounded-3xl border dark:border-slate-800 dark:bg-slate-900 p-8">

        <h2 className="mb-8 text-xl font-semibold">
          Transaction Information
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Title */}

          <div>

            <label className="mb-2 flex items-center gap-2 font-medium">

              <FileText size={18} />

              Title

            </label>

            <input
              name="title"
              onChange={handelChange}
              value={formData.title}
              type="text"
              placeholder="Netflix Subscription"
              className="w-full rounded-xl border border-slate-700 dark:bg-slate-950 px-4 py-3 outline-none transition focus:border-violet-500"
            />
            <span className="text-red-500/90 text-sm">{error.title}</span>

          </div>

          {/* Amount */}

          <div>

            <label className="mb-2 flex items-center gap-2 font-medium">

              ₹

              Amount

            </label>

            <input
              name="amount"
              value={formData.amount}
              onChange={handelChange}
              type="text"
              placeholder="799"
              className="w-full rounded-xl border border-slate-700 dark:bg-slate-950 px-4 py-3 outline-none transition focus:border-violet-500"
              />

              <span className="text-red-500/90 text-sm">{error.amount}</span>
          </div>

          {/* Category */}

          <div>

            <label className="mb-2 flex items-center gap-2 font-medium">

              <Tag size={18} />

              Category

            </label>
            
            <select
            name="Category"
            value={formData.Category}
            className="w-full rounded-xl border border-slate-700 dark:bg-slate-950 px-4 py-3 outline-none transition focus:border-violet-500" 
            onChange={handelChange}
            >
              <option value="">Select Category</option>
              {categoryOptions.map((c)=>{
                return <option key={c} value={c}> {c} </option>
              })}
            </select> 
          
              <span className="text-red-500/90 text-sm">{error.category}</span>
  
          </div>

          {/* Date */}

          <div>

            <label className="mb-2 flex items-center gap-2 font-medium">

              <Calendar size={18} />

              Date

            </label>

            <input
              name="date"
              value={formData.date}
              onChange={handelChange}
              type="date"
              className="w-full rounded-xl border border-slate-700 dark:bg-slate-950 px-4 py-3 outline-none transition focus:border-violet-500"
              />
              <span className="text-red-500/90 text-sm">{error.date}</span>

          </div>

        </div>

        {/* Description */}

        <div className="mt-6">

          <label className="mb-2 flex items-center gap-2 font-medium">

            <FileText size={18} />

            Description

          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handelChange}
            rows="5"
            placeholder="Add a note..."
            className="w-full resize-none rounded-xl border border-slate-700 dark:bg-slate-950 px-4 py-3 outline-none transition focus:border-violet-500"
            ></textarea>

            <span className="text-red-500/90 text-sm">{error.description}</span>
        </div>

        {/* Buttons */}

        <div className="mt-8 flex justify-end gap-4">

          <button className="rounded-xl border border-slate-700 px-8 py-3 transition hover:bg-slate-800">

            Cancel

          </button>

          <button className="rounded-xl bg-blue-200 dark:bg-violet-600 px-8 py-3 font-medium transition hover:bg-violet-500" onClick={()=>validate(formData,setformData,error,setError,type)}>

            Save Transaction

          </button>

        </div>

      </section>

    </main>
  );
};

export default TransactionForm;