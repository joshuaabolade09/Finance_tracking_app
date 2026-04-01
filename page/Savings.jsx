import DashboardLayout from "../components/DashboardLayout";
import { useState } from "react";
import { Icon, Plus } from "lucide-react";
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
  Trash2
} from "lucide-react";
import GoalList from "../components/GoalList";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import IncomeModal from "../components/IncomeModal";

function Savings({dispatch, state}) {
//Total Target Calculation


const format = (num) =>
  Number(num).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const  totalTarget= format(state.goal.reduce((acc,g)=> acc + g.intendedReach, 0))
 const currentReached = format(state.goal.reduce((acc,g)=> acc + g.currentReach, 0))

  //Pagination Logic
  const startIndex = (state.currentPage-1 )* state.itemsPerPage
const endIndex = (startIndex) + (state.itemsPerPage)
const paginatedPage= state.goal.slice(startIndex, endIndex)

let totalPages = Math.ceil(state.goal.length/state.itemsPerPage)

//Calculate No of Completed Goals
const completedGoals = state.goal.filter((g)=> g.currentReach >= g.intendedReach).length
const totalGoals = state.goal.length



 
  return (
    <div className="relative">
    <div className={`p-6 max-w-5xl animate-fade-in transition-opacity duration-300 ${state.goalModal ? "opacity-20" : "opacity-100"} ${state.addgoalIncomeModal ? "opacity-20" : "opacity-100"}`}>
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Savings Goals</h1>

        <button onClick={()=>dispatch({type: "OPEN_GOAL"})}  className="bg-green-500 hover:bg-green-700 hover:scale-105 transition-all duration-300 text-white px-4 py-2 rounded-md text-sm">
          + Add Goal
        </button>

       
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">

        <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="bg-blue-100 h-12 w-12 gap-2 rounded flex items-center justify-center">
            <PiggyBank className="text-blue-500 h-8 w-8 transition-transform hover:scale-110"></PiggyBank>
          </div>
               
          <div>
             
            <p className="text-sm text-gray-500">Total Saved</p>
            <h2 className="text-2xl font-bold">$ {currentReached}</h2>
            <p className="text-blue-500 text-sm">+ $500 this month</p>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="bg-green-100 h-12 w-12 gap-2 rounded flex items-center justify-center">
            <Target className="text-green-500 h-8 w-8 transition-transform hover:scale-110"></Target>
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Target</p>
            <h2 className="text-2xl font-bold">$ {totalTarget}</h2>
          </div>
        </div>

      </div>

      <div className="mb-4">
        <h2 className="text-lg font-semibold">Your Savings Goals</h2>
        <p className="text-sm text-gray-500">
          Track and manage your savings
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-6 space-y-6">

        <div className="flex flex-col gap-4 p-2 rounded-lg hover:bg-gray-50 transition">
           {state.goal.length===0 ? <p className="text-center px-3 py-2 text-gray-600">No savings goals yet.</p>  : paginatedPage.map((g) => {
  const Icon = g.icon;
  const percentage = Math.round((g.currentReach / g.intendedReach) * 100);

  return (
   <div
  key={g.id}
  className="p-4 rounded-lg hover:bg-gray-50 transition space-y-3"
>
  {/* TOP ROW */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

    {/* LEFT */}
    <div className="flex items-center gap-3">
      <div className={`${g.color?.bg} h-10 w-10 rounded flex items-center justify-center`}>
        {Icon && <Icon className={`${g.color?.text} h-5 w-5`} />}
      </div>

      <div>
        <p className="text-sm font-medium text-gray-800">
          {g.goalName}
        </p>

        <p className="text-xs text-gray-400">
          {g.subCategory || g.category}
        </p>
      </div>
    </div>

    {/* RIGHT */}
    <div className="flex items-center justify-between sm:justify-end gap-3">

      {/* ✅ MOBILE VERSION */}
      <div className="sm:hidden flex flex-col">
        <p className="text-sm font-semibold text-gray-700">
          ${g.currentReach}
        </p>
        <p className="text-xs text-gray-400">
          of ${g.intendedReach}
        </p>
      </div>

      {/* ✅ DESKTOP VERSION */}
      <div className="hidden sm:block text-right">
        <p className="text-sm font-semibold text-gray-700">
          {percentage}%
        </p>
        <p className="text-xs text-gray-400">
          ${g.currentReach} / ${g.intendedReach}
        </p>

        {g.currentReach >= g.intendedReach && (
          <p className={`${g.color?.text} text-xs`}>
            Goal Completed
          </p>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2">
        <button
          className="p-2 rounded-md hover:bg-blue-100 transition"
          onClick={() => dispatch({ type: "EDIT_GOAL", payload: g })}
        >
          <Pencil className="h-4 w-4 text-gray-500 hover:text-blue-500" />
        </button>

        <button
          onClick={() => dispatch({ type: "DELETE_GOAL", payload: g.id })}
          className="p-2 rounded-md bg-gray-100 hover:bg-red-100 transition"
        >
          <Trash2 className="h-4 w-4 text-gray-600 hover:text-red-600" />
        </button>

        {g.currentReach < g.intendedReach && (
          <button
            onClick={() =>
              dispatch({ type: "ADD_GOAL_INCOME", payload: g })
            }
            className="p-2 rounded-md bg-gray-100 hover:bg-green-100 transition"
          >
            <Plus className="h-4 w-4 text-gray-600 hover:text-green-600" />
          </button>
        )}
      </div>
    </div>
  </div>

  {/* PROGRESS BAR */}
  <div className="w-full bg-gray-200 rounded-full h-2">
    <div
      className={`${g.color?.text.replace("text", "bg")} h-2 rounded-full transition-all duration-500`}
      style={{ width: `${percentage}%` }}
    ></div>
  </div>

  {/* ✅ MOBILE PERCENTAGE BELOW */}
  <div className="sm:hidden text-right text-xs text-gray-500">
    {percentage}% completed
  </div>
</div>
  );
})}      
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
</div>

{state.goalModal && (<GoalList dispatch={dispatch} state={state}/>)} 
{state.addgoalIncomeModal && (<IncomeModal dispatch={dispatch} state={state}/>)} 
    </div>
  );
}

export default Savings