import { useState } from "react"

function IncomeModal({state, dispatch}) {
  const [currentSaved, setCurrentsaved]= useState("")

    function AddAmount(e){
      if(!state.editingGoal) return 
        e.preventDefault()
        dispatch({type:"ADD_GOAL_AMOUNT",
          payload:{
            id:state.editingGoal.id,
            currentReach : Number(currentSaved) 
         
          }

        }
          
        )

        dispatch({type: "DELETE_GOAL_INCOME_MODAL"})
        setCurrentsaved("")
      
    }
    return (
        <div>
             <div className="relative p-6">

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 ">

        {/* Modal Card */}
        <div className="bg-white w-[90%] max-w-md p-6 rounded-2xl shadow-xl transform transition-all duration-300 scale-100">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Add SavedIncome
            </h2>

            <button
              onClick={() => dispatch({ type: "DELETE_GOAL_INCOME_MODAL" })}
              className="text-gray-500 hover:text-gray-700" 
            >
              ✕
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={AddAmount} >

          

            <div>
              <label className="block text-sm text-gray-600 mb-1">
               Desire Saved Amount
              </label>
              <input
                type="number" required
                placeholder="Target amount" 
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              value={currentSaved} onChange={(e)=> setCurrentsaved(e.target.value)}
              />
             
          
            </div>

            
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Date
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
               
               required
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
              
                className="px-4 py-2 border rounded-md" onClick={()=> dispatch({type:"DELETE_GOAL_INCOME_MODAL"})}
              >
                Cancel
              </button>

              <button
                type="submit" 
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-all duration-200"
              >
                Add Amount
              </button>
            </div>

          </form>

        </div>

      </div>

    </div>
        </div>
    )
}

export default IncomeModal
