import { FiPlus, FiDollarSign, FiTrendingUp, FiTrendingDown } from "react-icons/fi";
import { FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { SiNetflix } from "react-icons/si";
import {
  PiggyBank,
  Target,
  Plane,
  Laptop,
  ShieldAlert,
  Clock,
  Pencil,
  MoreHorizontal,
  Type,
  Trash2,
} from "lucide-react";
import TransactionList from "../components/TransactionList";
import { useState } from "react";


function Transactions({state,dispatch}) {
//Total Expenses Calculation
  const [orderByAmount, setOrderByAmount]= useState(null)
  const [orderByDate,setOrderByDate]= useState('asc')
  const [search, setSearch]= useState("" )

//Sorting Function
  function sortTransactions(transactions, field, order){
    return ([...transactions].sort((a,b)=>{
   if (field=== "amount"){
    return order=== 'asc' ? (a.amount- b.amount) : (b.amount-a.amount)
   }

   if 
    (field=== "date"){

      const dateA = new Date(a.date)
      const dateB = new Date(b.date)
    return order=== 'asc' ? (dateA- dateB) : (dateB-dateA)
   }
return 0
    }))
  }
  //Filtering by Search and Date Logic
const filteredExpenses = state.transactions.filter((t) => {
  const typeMatch = state.filter === "All" || t.type === state.filter;
  const searchMatch = (t.name || "").toLowerCase().includes((state.searchText || "").toLowerCase());
  return typeMatch && searchMatch;
});
//Pagination Logic
const startIndex = (state.currentPage-1 )* state.itemsPerPage
const endIndex = (startIndex) + (state.itemsPerPage)

const sortedTransactions = sortTransactions(filteredExpenses, state.sortBy, state.sortOrder)



const totalPages= Math.ceil(filteredExpenses.length/state.itemsPerPage)



const paginatedTransactions= sortedTransactions.slice(startIndex, endIndex)
  return (
    <div className="p-4 md:p-6 space-y-6">
<div>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
            Transactions
          </h1>
          
        </div>
        
      {/* Page Header */}
      <div className="flex flex-col md:flex-row   md:items-center md:justify-between gap-3">

        <input type="text"  placeholder="Search " value={state.searchText} onChange={(e)=>dispatch({
  type: "SEARCH_TEXT",
  payload: e.target.value
})} className="border b-2 rounded-md px-2 py-2 w-1/5"></input>
        <div>
         
          
        </div>
        

        <button onClick={()=>dispatch({type: "OPEN_TRANSACTION"})} className=" items-center flex gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-transform hover:scale-105 -translate-y-1 duration-300">
          + Add Transaction
        </button>

      {state.transactionModal && (
       <TransactionList dispatch={dispatch} state={state}/>
      )}
      </div>


      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:shadow-md transition-transform -translate-y-1 duration-300">
        
        <div className=" flex gap-4 items-center  text-sm text-gray-600">
          Date Range
          <select className="border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
            <option>01 Mar 2024 - 31 Mar 2024</option>
            <option>01 Feb 2024 - 29 Feb 2024</option>
          </select>
        </div>

<div className=" flex gap-4 items-center  text-sm text-gray-600">
        <div className="flex flex-wrap gap-2">
          <button onClick={()=>dispatch({type:"All"})} className={`px-2 py-1 text-sm rounded-md transition-colors duration-300 
  ${state.filter === "All"
    ? "bg-blue-600 text-white"
    : "bg-gray-100 hover:bg-gray-200"}`}  >
            All
          </button>

           <button onClick={()=>dispatch({type:"FILTER_INCOME"})} className={`px-2 py-1 text-sm rounded-md transition-colors duration-300 
  ${state.filter === "Income"
    ? "bg-blue-600 text-white"
    : "bg-gray-100 hover:bg-gray-200"}`}  >
            Income
          </button>

          <button onClick={()=>dispatch({type:"FILTER_EXPENSES"})} className={`px-2 py-1 text-sm rounded-md transition-colors duration-300 
  ${state.filter === "Expense"
    ? "bg-blue-600 text-white"
    : "bg-gray-100 hover:bg-gray-200"}`}  >
            Expenses
          </button>

            <select
    onChange={(e) =>
      dispatch({ type: "SET_SORT", payload: e.target.value })
    }
    className="border rounded-md px-2 py-1 text-sm"
  >
    <option value="date">Date</option>
    <option value="amount">Amount</option>
  </select>

  
  <button
    onClick={() => dispatch({ type: "TOGGLE_SORT_ORDER" })}
    className="px-3 py-1 text-sm bg-gray-100 rounded-md hover:bg-gray-200"
  >
    {state.sortOrder === "asc" ? "⬆️ Asc" : "⬇️ Desc"}
  </button>
        </div>
        
        
</div>
      </div>

      


      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 transition-transform -translate-y-1 duration-300">

        <h2 className="text-lg font-semibold text-gray-800 mb-4 ">
          Latest Transactions
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left transition-shadow hover:shadow-md duration-200">

            <thead className="text-gray-500 border-b">
              <tr className="transition-colors hover:bg-gray-50">
                <th className="py-3">Name</th>
                <th className="py-3 hidden sm:table-cell">Category</th>
                <th className="py-3 hidden sm:table-cell">Date</th>
                <th className="py-3">Amount</th>
                <th className="py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
  {  paginatedTransactions.length===0 ? 
  <tr>
    <td colSpan="5" className="text-center py-6 text-gray-500">
      No transactions found.
    </td>
  </tr>
  
  : paginatedTransactions.map((t) => (
    <tr key={t.id} className="hover:bg-gray-50 transition-colors">
      <td className="py-3 flex items-center gap-2">
       {t.icon &&( <t.icon className={`w-6 h-6 ${t.type === "Income" ? "text-green-500" : "text-red-500"}`} />)}
        {t.name}
      </td>
      <td className="hidden sm:table-cell">{t.category}</td>
      <td className="hidden sm:table-cell">{t.date}</td>
      <td className={`${t.type === "Income" ? "text-green-600" : "text-red-500"} font-medium`}>
        {t.type === "Income" ? "+" : "-"}${t.amount}
      </td>
      <td> <Trash2 className="h-4 text-gray-300 hover:text-gray-400 transition-colors" onClick={()=>dispatch({type:"DELETE_TRANSACTION", payload:t.id})}/> </td>
   <td>
     <div className="bg-gray-100 h-8 w-8 gap-2 rounded flex items-center justify-center">

    <Pencil className="text-gray-500 h-4 w-4 transition-transform hover:scale-110" onClick={()=> dispatch({type: "EDIT_TRANSACTION", payload:t})}/>
                  </div> 
                  </td>       
    </tr>
  ))}
</tbody>

            
          </table>

        </div>


        {/* Pagination */}
      <div className="flex justify-center mt-6 gap-2">


{Array.from({ length: totalPages }, (_, i) => (
  <button className={`w-8 h-8 flex items-center justify-center rounded-md
${state.currentPage === i+1 ? "bg-blue-600 text-white" : "bg-gray-100"}`}
    key={i}
    onClick={() => dispatch({ type: "SET_PAGE", payload: i + 1 })}
  >
    {i + 1}
  </button>
))}



</div>

      </div>

    </div>
  );
}

export default Transactions;