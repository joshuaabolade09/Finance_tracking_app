import { uiReducer } from "../Reducer/Reducer"

function Expenses({ dispatch}) {
    return (
       <div class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

  <div class="bg-white w-[90%] max-w-md rounded-xl shadow-xl p-6">

   
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-lg font-semibold text-gray-800">Add Expense</h2>
      <button onClick={()=>dispatch({type: "CLOSE_EXPENSES"})} class="text-gray-500 hover:text-gray-700">✕</button>
    </div>

 
    <form class="space-y-4">

      <div>
        <label class="block text-sm text-gray-600 mb-1">Expense Name</label>
        <input
          type="text"
          placeholder="e.g Grocery Shopping"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
        />
      </div>

   
      <div>
        <label class="block text-sm text-gray-600 mb-1">Amount</label>
        <input
          type="number"
          placeholder="$0.00"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
        />
      </div>

  
      <div>
        <label class="block text-sm text-gray-600 mb-1">Category</label>
        <select
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
        >
          <option>Food</option>
          <option>Transportation</option>
          <option>Entertainment</option>
          <option>Shopping</option>
          <option>Utilities</option>
          <option>Others</option>
        </select>
      </div>

      <div>
        <label class="block text-sm text-gray-600 mb-1">Date</label>
        <input
          type="date"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

   
      <div>
        <label class="block text-sm text-gray-600 mb-1">Notes</label>
        <textarea
          rows="3"
          placeholder="Optional details..."
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        ></textarea>
      </div>

      <button
        class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all duration-200"
      >
        Add Expense
      </button>

    </form>

  </div>

</div>
    )
}

export default Expenses
