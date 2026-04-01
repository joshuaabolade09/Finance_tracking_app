import { uiReducer } from "../Reducer/Reducer"
import { useReducer } from "react"
import { useState } from "react"
import { FiGift, FiShoppingCart, FiTruck, FiCoffee, FiCpu, FiFilm, FiHome, FiDollarSign } from "react-icons/fi"
import { FiTrash2 } from "react-icons/fi";
import { SiNetflix } from "react-icons/si";
function TransactionList({dispatch, state}) {

 const [amount, setAmount] = useState(state.editingTransaction?.amount || "")
const [category, setCategory] = useState(state.editingTransaction?.category || "")
const [type, setType] = useState(state.editingTransaction?.type || "Expense")
const [date, setDate] = useState(state.editingTransaction?.date || "")
const [name, setName] = useState(state.editingTransaction?.name || "")


 const categoryMap = {
  Salary: {   icon: FiDollarSign },
  Food: { icon: FiCoffee },
  Transportation: {  icon: FiTruck },
  Entertainment: { icon: FiFilm },
  Netflix:{icon:SiNetflix},
  Shopping: {  icon: FiShoppingCart },
  Utilities: { icon: FiHome },
  Gift: { icon: FiGift },
  Others: { icon: FiCpu },
};

function handleSubmit(e){
  e.preventDefault()
if (!state.editingTransaction){
  dispatch({


    type:"ADD_TRANSACTION",
    payload:{
      id:Date.now(),
      name,
      category,
      amount:Number(amount),
      date,
      type,
      icon:categoryMap[category]?.icon    
    }
  })

  
} else{
  dispatch({
    type:"UPDATE_TRANSACTION",
    payload:{
      id:state.editingTransaction?.id,
      name,
      category,
      amount: Number(amount),
       date,
       type,
        icon:categoryMap[category]?.icon,
    }
  })
}
console.log(type)
  dispatch({type:"CLOSE_TRANSACTION"})
  setName("")
  setAmount("")
  setCategory("")
  setType("Expense")
  setDate("")
}
  return (
    <div className="relative p-6">

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">

        {/* Modal Card */}
        <div className="bg-white w-[90%] max-w-md p-6 rounded-xl shadow-xl transform transition-all duration-300 scale-100">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-800" >
              Add Transaction
            </h2>

            <button onClick={()=>dispatch({type: "CLOSE_TRANSACTION"})} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>

               <div>
              <label className="block text-sm text-gray-600 mb-1" >
                Title
              </label>

              <input
                type="text"
                placeholder="Title"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                value={name}
                onChange={(e)=>setName(e.target.value)} required
              />
            </div>

            

            {/* Amount */}
            <div>
              <label className="block text-sm text-gray-600 mb-1" >
                Amount
              </label>

              <input
                type="number"
                placeholder="$ 0.00"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                value={amount}
                onChange={(e)=>setAmount(e.target.value)} required
              />
            </div>

            {/* Category + Type */}
            <div className="grid grid-cols-2 gap-3">

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Category
                </label>

                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                   value={category}
                onChange={(e)=>setCategory(e.target.value)} required>
                 <option value="">Select Category</option>
                 {Object.keys(categoryMap).map((cat)=>(
                  <option key={cat} value={cat}>{cat}</option>
                 ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1"  >
                  Type
                </label>

                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                value={type}
                onChange={(e)=>setType(e.target.value)} required>
                
                   <option value=""></option>
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                </select>
              </div>

            </div>

            {/* Date */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Date
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                 value={date}
                onChange={(e)=>setDate(e.target.value)} required
              />
            </div>

            {/* Notes */}
            <div>
              <textarea
                rows="3"
                placeholder="Add description..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-all duration-200 hover:scale-[1.02]"
            >
              Add Transaction
            </button>

          </form>

        </div>
      </div>

    </div>
  )
}

export default TransactionList