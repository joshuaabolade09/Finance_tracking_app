import { uiReducer } from "../Reducer/Reducer"
import { useReducer } from "react"
import { useState } from "react"
import { FiGift, FiShoppingCart, FiTruck, FiCoffee, FiCpu, FiFilm, FiHome, FiDollarSign } from "react-icons/fi"
import { FiTrash2 } from "react-icons/fi";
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
  Goal,
  Pi,
  Home,
  Car,
  GraduationCap,
  Gift,
  Plus,
  Key,
  GoalIcon,
} from "lucide-react";

function GoalList({ dispatch, state }) {

  const [goalName, setGoalName]= useState(state.editingGoal?.goalName || "")
  const [goalAmount, setGoalAmount]= useState(state.editingGoal?.goalAmount || null)
  const [goalDate, setGoalDate]= useState(state.editingGoal?.goalDate||null)
  const [goalCategory, setGoalCategory]= useState(state.editingGoal?.goalCategory||" ")
  

  const colors=[{ bg:"bg-blue-100", text:"text-blue-600"},
  { bg: "bg-green-100", text:"text-green-600"},
  { bg: "bg-red-100", text: "text-red-600"}]


  let goalDetails =[
  {name: "Savings", icon: PiggyBank, subcategories:["Emergency Fund","General Savings", "RainyDay money" ]},
  {name: "Travel", icon: Plane, subcategories:["Vacation","Trips", "Relocation" ]},
   {name: "Technology", icon: Laptop, subcategories:["Laptop","Phone", "Gadgets" ]},
    {name: "Housing", icon: Home, subcategories:["Rent","House Deposits", "Furnitures" ]},
     {name: "Transportation", icon: Car, subcategories:["Car","Bike", "Transport Expenses" ]},
      {name: "Education", icon: GraduationCap, subcategories:["Courses","Certification", "School fees" 

      ]},
       {name: "Health", icon: ShieldAlert, subcategories:["Medical bills ","Fitness", "Insurance" ]},
        {name: "Personal Goals", icon: Target, subcategories:["Business","Side Hustle", "Projects" ]},
         {name: "Travel", icon: Plane, subcategories:["Vacation","Trips", "Relocation" ]},
          {name: "LifeStyle", icon: Gift, subcategories:["Shoppings","EVents", "Hobbies" ]},
           {name: "Custom", icon: Plus}
  ]

  const [selectedGoal, SetSelectedGoal]= useState(state.editingGoal?.selectedCategory || "")
  const [selectedSubGoal, setSelectedSubGoal]= useState('')
  const selectedCategory= goalDetails.find((cat)=>cat.name === selectedGoal
  )


  
 

  function handleGoal(e){
     const randomColor= colors[Math.floor(Math.random()* colors.length)]
  console.log(randomColor)
    e.preventDefault()
if(!state.editingGoal)
    dispatch(
      
      {type:'ADD_GOAL',
      payload:{
        id:Date.now(),
        goalName,
        currentReach:0,
        intendedReach:Number(goalAmount),
        category:selectedGoal,
        subCategory:selectedSubGoal,
        goalDate,     
      icon:selectedCategory?.icon,
      color:randomColor,
       

      }
    }

    )
    else{
      dispatch({type:"UPDATE_GOAL",
        payload:{
          id:state.editingGoal?.id,
          goalName,
          currentReach:0,
          intendedReach:Number(goalAmount),
          category:selectedGoal,
        subCategory:selectedSubGoal,
        goalDate,     
      icon:selectedCategory?.icon,
      color:randomColor,
        }
      }
     )
    }

 dispatch({type:"CLOSE_GOAL"})
  setGoalName("")
  setGoalAmount("")
  setGoalDate("");
      SetSelectedGoal("")
        setSelectedSubGoal("")


  }



  return (
    <div className="relative p-6">

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">

        {/* Modal Card */}
        <div className="bg-white w-[90%] max-w-md p-6 rounded-2xl shadow-xl transform transition-all duration-300 scale-100">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Add Goal
            </h2>

            <button
              onClick={() => dispatch({ type: "CLOSE_GOAL" })}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleGoal}>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Goal Name
              </label>
              <input
                type="text"
                placeholder="Goal name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                value={goalName} onChange={(e)=> setGoalName(e.target.value)}
              />

            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Target Amount
              </label>
              <input
                type="number" required
                placeholder="Target amount" value={goalAmount} onChange={(e)=> setGoalAmount(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
             
          
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Category</label>
           <select value={selectedGoal} required onChange={(e)=> SetSelectedGoal(e.target.value)} className="w-full border rounded-md px-3 py-2 mt-3">
            <option value="">Select Category</option>
            {goalDetails.map((cat, index)=>(
              <option key={index}  value={cat.name}>{cat.name}</option>

            ))}

           </select>

           {selectedCategory?.subcategories && <select value={selectedSubGoal} onChange={(e)=> setSelectedSubGoal(e.target.value) } className="w-full border border-gray-300 rounded-md px-3 py-2 ">
            <option>Select SubCategory</option>
            {selectedCategory.subcategories.map((sub, index)=> 
            (<option value={sub} key={sub}>{sub}</option> )
            )}
            </select>}

        

  
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Date
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                 value={goalDate} onChange={(e)=> setGoalDate(e.target.value)}
               required
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => dispatch({ type: "CLOSE_GOAL" })}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-all duration-200"
              >
                Add Goal
              </button>
            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default GoalList;
