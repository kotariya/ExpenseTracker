import useTransactions from "./useTransactions";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const useOperation = () => {
  const navigate = useNavigate();
  const { transactions, setTransactions } = useTransactions();
  const deleteTransaction = (id) => {
    if (!confirm("Are you sure, you want to delete this transaction?")) return
    setTransactions((pre) => pre.filter((t) => t.id !== id));
    navigate('/transactions');
    toast.success("Transaction deleted Successfully")
  }
  const deleteAll = () => {
    const bool = confirm("Are you sure, you want to delete all transacttions? \n this action can not be reversed");
    if(!bool){
      return
    }
    else{
      setTransactions([]);
      toast.success("All Transactions deleted.")
    }
  }
  const validate = (formData, setformData, error, setError, type) => {
    setError({})
    let flag = true;
    const data = {
      ...formData,
      type,
      amount: Number(formData.amount)
    };
    if (!formData.title) {
      flag = false;
      setError((pre) => ({ ...pre, title: "Title is required" }))
    }
    if (formData.amount <= 0) {
      flag = false;
      setError((pre) => ({ ...pre, amount: "Amount must be grater than 0" }))
    }
    if (!formData.date) {
      flag = false;
      setError((pre) => ({ ...pre, date: "Please Select a date" }))

    }
    else if (new Date(formData.date) > new Date()) {
      flag = false;
      setError((pre) => ({ ...pre, date: "Date must not be in future" }))

    }
    if (!formData.Category) {
      flag = false;
      setError((pre) => ({ ...pre, category: "Please Choose a Category" }))
    }
    if(formData.description === ""){
      flag=false
      setError((pre)=>({...pre,description:"Add a description"}))
    }

    if (flag === true) {
      setTransactions((pre) => [data, ...pre]);
      toast.success("Transaction Added.")
      setformData({
        id: crypto.randomUUID(),
        title: "",
        type: "",
        amount: "",
        Category: "",
        date: "",
        description: "",
      });
    }
    else {
      console.log(error)
    }
  }
  return { validate, deleteTransaction,deleteAll }
}
export default useOperation