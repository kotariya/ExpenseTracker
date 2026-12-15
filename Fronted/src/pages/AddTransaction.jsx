import Navbar from "../components/Navbar"
import TransactionForm from "../components/TransactionForm"

const AddTransaction = () => {
    return(
        <>
            <Navbar pageName="Add Transaction" />
            <TransactionForm/>
        </>
    )
}
export default AddTransaction