import useTransactions from "../hooks/useTransactions";
import { BarChart, Legend, ResponsiveContainer, Tooltip, Bar, XAxis, YAxis } from "recharts";
const IncomeExpenseChart = () => {
    const { transactions, setTransactions } = useTransactions();
    let inc = 0, exp = 0;
    let months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
    let data = {}
    transactions.forEach((element) => {
        let date = new Date(element.date)
        let year = date.getFullYear()
        let month = months[date.getMonth()]
        let key = `${year}${month}`
        if (!data[key]) {
            data[key] = {
                month: key,
                income: 0,
                expense: 0
            }
        }
        element.type === "Expense" ? data[key].expense += element.amount : data[key].income += element.amount
    });
    const result = Object.values(data).sort(
        (a, b) => new Date(a.month) - new Date(b.month)
    ); return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={result}>
                <XAxis dataKey={"month"} />
                <YAxis />
                <Tooltip  contentStyle={{
                    backgroundColor : "#1e2025",
                    color : "#6d8ed4",
                    border : "1px solid black",
                    borderRadius: "12px"
                }}/>
                <Bar dataKey={"income"} fill="#0b9625"></Bar>
                <Bar dataKey={"expense"} fill="#c30316"></Bar>
            </BarChart>
        </ResponsiveContainer>
    )
}
export default IncomeExpenseChart;