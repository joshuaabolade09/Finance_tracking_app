import { ShoppingCart, TrendingUp } from "lucide-react"
import DashboardLayout from "../components/DashboardLayout"
import { FiShoppingCart, FiActivity,FiCheckCircle,FiTrendingUp } from "react-icons/fi"

function Reports({state, dispatch}) {

  //Calculate No of Completed Goals
const completedGoals = state.goal.filter((g)=> g.currentReach >= g.intendedReach).length
const totalGoals = state.goal.length

//Calculated Top Spending Category
const categoryTotals = state.transactions.reduce((totals, t) => {
  if (t.type === "Expense") { 
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  }
  return totals;
}, {});

const topSpendingCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b, null);
const maxAmount = Math.max(...Object.values(categoryTotals));


 const format = (num) =>
  Number(num).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const totalIncome = format(
  state.transactions.reduce((sum, t) =>
    t.type === "Income" ? sum + t.amount : sum, 0)
);

const totalExpenses = format(
  state.transactions.reduce((sum, t) =>
    t.type === "Expense" ? sum + t.amount : sum, 0)
);

const netBalance = format(
  state.transactions.reduce((sum, t) =>
    t.type === "Income"
      ? sum + t.amount
      : sum - t.amount, 0)
);

  const recentTransactions = [...state.transactions]
  .sort((a, b) => new Date(b.date) - new Date(a.date)) // sort descending by date
  .slice(0, 3);
  return (
    <div class="p-6 space-y-8 bg-gray-50 min-h-screen">


  <div class="flex justify-between items-center">
    <h1 class="text-2xl font-semibold text-gray-800">Reports</h1>

    <select class="border rounded-md px-3 py-2 text-sm">
      <option>This Month</option>
      <option>Last Month</option>
      <option>This Year</option>
    </select>
  </div>


  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

    <div class="bg-white p-5 rounded-xl shadow-sm">
      <p class="text-sm text-gray-500">Total Income</p>
      <h2 class="text-2xl font-bold text-green-600 mt-2">${totalIncome}</h2>
    </div>

    <div class="bg-white p-5 rounded-xl shadow-sm">
      <p class="text-sm text-gray-500">Total Expenses</p>
      <h2 class="text-2xl font-bold text-red-500 mt-2">${totalExpenses}</h2>
    </div>

    <div class="bg-white p-5 rounded-xl shadow-sm">
      <p class="text-sm text-gray-500">Net Balance</p>
      <h2 class="text-2xl font-bold text-gray-800 mt-2">${netBalance}</h2>
    </div>

  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">


  <div class="bg-white p-5 rounded-xl shadow-sm">
    <p class="text-sm text-gray-500">Goals Completed</p>
    <h2 class="text-2xl font-bold text-green-600 mt-2">
      {completedGoals} / {totalGoals} Goals
    </h2>
  </div>


  <div class="bg-white p-5 rounded-xl shadow-sm">
    <p class="text-sm text-gray-500">Insight</p>
    <h2 class="text-lg font-semibold text-gray-800 mt-2">
      Top spending category: {topSpendingCategory || "N/A"}
    </h2>
    <p class="text-sm text-gray-400 mt-1">
      You spent most on {topSpendingCategory || "N/A"} this month, totaling ${maxAmount ? format(maxAmount) : "0.00"}.
    </p>
  </div>

</div>



  <div class="bg-white p-6 rounded-xl shadow-sm">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-lg font-semibold text-gray-800">Cashflow Overview</h2>
      <span class="text-sm text-gray-400">Monthly</span>
    </div>

    <div class="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
      Chart goes here
    </div>
  </div>


 
  <div class="bg-white p-6 rounded-xl shadow-sm">

    <h2 class="text-lg font-semibold text-gray-800 mb-4">
      Spending by Category
    </h2>

    <div class="space-y-4">

      <div>
        <div class="flex justify-between text-sm mb-1">
          <span>Food</span>
          <span>$0 / 100%</span>
        </div>
        <div class="w-full bg-gray-200 h-2 rounded-full">
          <div class="bg-blue-500 h-2 rounded-full w-1/2"></div>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-sm mb-1">
          <span>Transport</span>
          <span>$0 / 100%</span>
        </div>
        <div class="w-full bg-gray-200 h-2 rounded-full">
          <div class="bg-green-500 h-2 rounded-full w-1/3"></div>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-sm mb-1">
          <span>Entertainment</span>
          <span>$0 / 100%</span>
        </div>
        <div class="w-full bg-gray-200 h-2 rounded-full">
          <div class="bg-red-500 h-2 rounded-full w-2/3"></div>
        </div>
      </div>

    </div>

  </div>



 

    

    {/* Recent Transactions */}
  <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300">
    
    <div className="flex justify-between items-center mb-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Recent Transactions
        </h3>
        <p className="text-sm text-gray-500">
          Your latest activity
        </p>
      </div>
    </div>

    <div className="space-y-4">
      {recentTransactions.length === 0 ? (
        <p className="text-center text-gray-400 py-6">
          No transactions found
        </p>
      ) : (
        recentTransactions.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition"
          >
            {/* LEFT */}
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full ${
                  t.type === "Income"
                    ? "bg-green-100"
                    : "bg-red-100"
                }`}
              >
                {t.icon && (
                  <t.icon
                    className={`w-5 h-5 ${
                      t.type === "Income"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  />
                )}
              </div>

              <div>
                <p className="text-sm font-medium text-gray-800">
                  {t.name}
                </p>
                <p className="text-xs text-gray-400">
                  {t.date}
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="text-right">
              <p
                className={`text-sm font-semibold ${
                  t.type === "Income"
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {t.type === "Income" ? "+" : "-"}${t.amount}
              </p>
              <p className="text-xs text-gray-400">
                {t.category}
              </p>
            </div>
          </div>
        ))
      )}
    </div>

  </div>

</div>
   
  )
}

export default Reports