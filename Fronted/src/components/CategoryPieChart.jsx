import { PieChart, Tooltip, Legend, Pie, ResponsiveContainer } from "recharts"
import { Cell } from "recharts"
import useTransactions from "../hooks/useTransactions"
import { expenseCategories } from "../utils/categories"
const CategoryPiechart = () => {
    const { transactions, setTransactions } = useTransactions()
    let Categories = {
        "Food": 0,
        "Transport": 0,
        "Shopping": 0,
        "Bills": 0,
        "Entertainment": 0,
        "Healthcare": 0,
        "Education": 0,
        "Travel": 0,
        "Other": 0
    }
    transactions.forEach((t) => {
    if (t.type === "Expense" ) {
        Categories[t.Category] += t.amount;
    }
});
    const expenseArray = Object.entries(Categories)
        .filter(([category, value]) => value > 0)
        .map(([category, value]) => ({
            category,
            value
        }));
   const COLORS = [
  "#7C3AED", // Electric purple
  "#2563EB", // Blue
  "#10B981", // Emerald
  "#F97316", // Orange
  "#E11D48", // Rose
  "#0891B2", // Sky
  "#84CC16", // Lime
  "#9333EA", // Purple
  "#64748B"  // Slate
];
    return (
        <ResponsiveContainer width="100%" height="100%">

            <PieChart>
                <Tooltip contentStyle={{
                    backgroundColor : "#0f172a",
                    color : "white",
                    border : "1px solid black",
                    borderRadius: "12px"
                }} />
                <Legend />
                <Pie
                    data={expenseArray}
                    dataKey="value"
                    nameKey="category"
                    stroke="#40064f"
                    strokeWidth={2}
                >
                    {
                        expenseArray.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))
                    }
                </Pie>
            </PieChart>
        </ResponsiveContainer>
    )
}
export default CategoryPiechart