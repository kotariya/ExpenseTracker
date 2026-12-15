import Navbar from "../components/Navbar";
import InfoCard from "../components/InfoCard";
import {
  ArrowLeft,
  Calendar,
  CreditCard,
  Tag,
  FileText,
  CircleDollarSign,
  SquarePen,
  Trash2,
  Type,
  IndianRupee,
  PanelTop,
  SquareX,
  ArrowDownToLine
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import useTransactions from "../hooks/useTransactions"
import { useState,useEffect } from "react";
import EditInputCard from '../components/EditInputCard'
import useOperation from '../hooks/useOperation'
import { toast } from "react-toastify";
const TransactionDetails = () => {


  const navigate = useNavigate();
  let { id } = useParams();
  const { transactions, setTransactions } = useTransactions();
  const currentTransaction = transactions.find((t) => t.id === id)
  const [mode, setMode] = useState("View");
  const { validate, deleteTransaction } = useOperation();

  const [editData, setEditData] = useState(currentTransaction);
  useEffect(() => {
    setEditData(currentTransaction);
  }, [currentTransaction]);
  const updateTransaction = () => {
    setMode("Edit");
  }

  const handelSave = () => {
    setMode("View")
    console.log(transactions)
    console.log(editData)
    setTransactions((pre) => pre.map((t) => {
      return t.id === id ? { ...editData, amount: Number(editData.amount) } : t
    }))
    toast.success("Saved")
  }

  {
    return !currentTransaction ? (
      <>
        <Navbar pageName={"Transaction Details"} />
        <main className="p-8 mx-auto max-w-3xl flex justify-center items-center">
          <div className="font-bold text-3xl text-purple-600 bg-slate-600/40 rounded-2xl p-30">
            No Transaction Found
          </div>
        </main>
      </>
    ) :
      (
        <>
          <Navbar pageName="Transaction Details" />

          <main className="max-w-5xl mx-auto p-8">

            {/* Back Button */}

            <button className="flex items-center gap-2 text-slate-400 hover:text-white transition" onClick={() => navigate('/transactions')}>

              <ArrowLeft size={18} />

              Back to Transactions

            </button>

            {/* Card */}



            {/* Header */}

            {mode === "Edit" ? (
              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-8">
                <div className="mt-10 grid md:grid-cols-2 gap-6">

                  <EditInputCard
                    x="title"
                    icon={PanelTop}
                    title="Title"
                    value={editData.title}
                    action={setEditData}
                  />

                  <EditInputCard
                    x="type"
                    icon={Type}
                    title="Type"
                    value={editData.type}
                    action={setEditData}
                  />

                  <EditInputCard
                    x="amount"
                    icon={IndianRupee}
                    title="Amount"
                    value={editData.amount}
                    action={setEditData}
                  />

                  <EditInputCard
                    x="Category"
                    icon={Tag}
                    title="Category"
                    value={editData.Category}
                    action={setEditData}

                  />
                  <EditInputCard
                    x="date"
                    icon={Calendar}
                    title="Date"
                    value={editData.date}
                    action={setEditData}
                  />
                  <EditInputCard
                    x="description"
                    icon={CircleDollarSign}
                    title="Description"
                    value={editData.description}
                    action={setEditData}
                  />
                </div>
                <div className="mt-8 flex justify-end gap-4">

                  <button className="flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 hover:bg-slate-800 transition" onClick={handelSave}>

                    <ArrowDownToLine size={18} />

                    Save

                  </button>

                  <button className="flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-3 hover:bg-rose-500 transition" onClick={() => { setMode("View"); setEditData(currentTransaction) }}>

                    <SquareX size={18} />

                    cancel

                  </button>

                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-8">
                <div className="mt-10 grid md:grid-cols-2 gap-6">

                  <InfoCard
                    icon={PanelTop}
                    title="Title"
                    value={currentTransaction.title}
                  />

                  <InfoCard
                    icon={Type}
                    title="Type"
                    value={currentTransaction.type}
                  />

                  <InfoCard
                    icon={IndianRupee}
                    title="Amount"
                    value={currentTransaction.amount}
                  />

                  <InfoCard
                    icon={Tag}
                    title="Category"
                    value={currentTransaction.Category}
                  />

                  <InfoCard
                    icon={Calendar}
                    title="Date"
                    value={currentTransaction.date}
                  />

                  <InfoCard
                    icon={CircleDollarSign}
                    title="Description"
                    value={currentTransaction.description}
                  />

                </div>

                {/* Buttons */}

                <div className="mt-8 flex justify-end gap-4">

                  <button className="flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 hover:bg-slate-800 transition" onClick={updateTransaction}>

                    <SquarePen size={18} />

                    Edit

                  </button>

                  <button className="flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-3 hover:bg-rose-500 transition" onClick={() => deleteTransaction(id)}>

                    <Trash2 size={18} />

                    Delete

                  </button>

                </div>


              </div>
            )}

          </main>
        </>
      );
  }
};

export default TransactionDetails;