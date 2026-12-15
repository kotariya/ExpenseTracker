import { useContext } from "react"
import TransactionContext from "../context/TransactionsContext"

const useTransactions = () => {
    return useContext(TransactionContext)
}
export default useTransactions