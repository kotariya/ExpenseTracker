import Navbar from "../components/Navbar";
import TransactionTable from "../components/TransactionTable";
import { Plus, Search, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import useTransactions from "../hooks/useTransactions";
import TransactionContext from "../context/TransactionsContext";
import { incomeCategories,expenseCategories } from "../utils/categories";
const Transactions = () => { 

  const navigate = useNavigate();
  const { transactions, setTransactions } = useTransactions();
  const [searchValue, setSearchValue] = useState("");
  const [showFilter, setShowFilter] = useState(false)
  const [filters,setFilters] = useState({type : "All",Category:"All"})

  let filtered = transactions.filter((t)=>{
    const typeMatch = t.type === filters.type || filters.type === "All"
    const CategoryMatch = t.Category === filters.Category || filters.Category === "All"
    return typeMatch && CategoryMatch
  })
  
  let result = filtered.filter((t)=>{
    return t.title.toLowerCase().includes(searchValue.toLowerCase()) || t.Category.toLowerCase().includes(searchValue.toLowerCase()) || t.date.toLowerCase().includes(searchValue.toLowerCase())
  })
  const limit = 5;
  const no = Math.ceil(transactions.length / 5);
  const pageNo = Array.from({length : no},(_,index)=>index+1)
  const [page,setPage] = useState(1)
  let start = (page-1)*limit;
  let end = start+limit;
  
  return (
    <>
      <Navbar pageName="Transactions" />

      <main className="p-8">

        <div className="rounded-2xl border dark:border-slate-800 dark:bg-slate-900 p-6">

          {/* Header */}

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <h2 className="text-2xl font-bold">
                All Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Manage your income and expenses.
              </p>

            </div>

            {/* Right Side */}

            <div className="flex flex-wrap items-center gap-3">

              {/* Search */}

              <div className="relative">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 dark:text-slate-500"
                />

                <input
                  value={searchValue}
                  onChange={(e)=>setSearchValue(e.target.value)}
                  placeholder="Search..."
                  className="w-64 rounded-xl border dark:border-slate-700 dark:bg-slate-950 py-2 pl-10 pr-4 outline-none focus:border-violet-600"
                />

              </div>

              {/* Filter */}
              <div className="relative">

                <button className="flex items-center gap-2 rounded-xl border dark:border-slate-700 dark:bg-slate-950 px-4 py-2 hover:border-violet-600" onClick={() => setShowFilter((pre) => !pre)}>

                  <Filter size={18} />

                </button>
                {showFilter
                  && 
                  <div className="absolute right-0 mt-2 w-50 rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-xl z-20 ">
                        <h2 className="mb-3 text-lg font-semibold text-white">Filters</h2>
                        <div>
                        <label className="mb-1 block text-sm text-slate-300">Type</label>
                            <select className="w-full rounded-lg border border-slate-700 bg-slate-800 p-2 text-white" value={filters.type} onChange={(e)=>setFilters({...filters,type:e.target.value,Category:"All"})}>
                              <option value="All">All</option>
                              <option value="Expense">Expense</option>
                              <option value="Income">Income</option>
                            </select>
                        </div>
                        <div>
                           <label className="mb-1 block text-sm text-slate-300">Category</label>

                            <select className="w-full rounded-lg border border-slate-700 bg-slate-800 p-2 text-white" value={filters.Category} onChange={(e)=>setFilters({...filters,Category:e.target.value})}>
                              <option value="All">All</option>

                              {filters.type === "All" && [...new Set([...expenseCategories, ...incomeCategories])].map((c)=><option value={c} key={c}>{c}</option>)}

                              {filters.type === "Income" && incomeCategories.map((c)=><option value={c} key={c}>{c}</option>)}

                              {filters.type === "Expense" && expenseCategories.map((c)=><option value={c} key={c}>{c}</option>)}

                            </select>
                        </div>
                        <div className="flex justify-end gap-2 mt-2">
                            <button className="text-sm rounded-lg border border-slate-600 px-2 py-1 text-white hover:bg-slate-800" onClick={()=>setFilters({type:"All",Category:"All"})}>Reset</button>
                        </div>
                  </div>
                }
              </div>

              {/* Add */}

              <button
                onClick={() => navigate("/addTransaction")}
                className="flex items-center gap-2 rounded-xl bg-blue-400/40 dark:bg-violet-600 px-5 py-2 font-medium transition hover:bg-blue-400 dark:hover:bg-violet-500"
              >

                <Plus size={18} />

                Add

              </button>

            </div>

          </div>

          {/* Table */}

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-800">

            <TransactionTable data={result.slice(start,end)} onView={(id) => navigate(`/transactionDetails/${id}`)} />

          </div>

          <div className="mt-8 justify-center flex p-2">
                  {pageNo.map((p)=>
                  <button key={p} className={`${page===p?"bg-blue-400/40 dark:bg-slate-500 ":""} m-1 p-1 h-8 w-8 rounded-md`} onClick={()=>setPage(p)}>{p}</button>
                  )}          
          </div>

          {/* Footer */}

          <div className="mt-5 flex justify-between text-sm text-slate-400">

            <span>Showing all transactions</span>

            <span>Total : {transactions?.length || 0}</span>

          </div>

        </div>

      </main>
    </>
  );
};

export default Transactions;