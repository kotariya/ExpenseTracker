import TransactionContext from "../context/TransactionsContext"
import { useEffect, useState } from "react"

// children is a predefined react prop(object key)

const TransactionProvider = ({children}) => {
    const [transactions,setTransactions] = useState(()=>{
    const saved = localStorage.getItem('Transactions');
    return  saved ? JSON.parse(saved) : []
    });
    useEffect(()=>{
      localStorage.setItem('Transactions',JSON.stringify(transactions));
    },[transactions])
    return(
            <TransactionContext.Provider value={{transactions,setTransactions}}>
                {children}
            </TransactionContext.Provider>
    )
}
export default TransactionProvider