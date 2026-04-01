import { FiPlus, FiDollarSign, FiTrendingUp, FiTrendingDown } from "react-icons/fi";
import { FiShoppingCart } from "react-icons/fi";
import { SiNetflix } from "react-icons/si";
import Expenses from "../components/Expenses";
import Transactions from "./Transactions";
import { FiTrash2 } from "react-icons/fi";
import {
  Plus,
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

export default function Dashboard({state, dispatch}) {

//Total Expenses Calculation
  const totalExpenses= state.transactions.filter((t)=> t.type==="Expense").reduce((curr, t)=> curr + t.amount, 0).toFixed(2)

 const recentTransactions = [...state.transactions]
  .sort((a, b) => new Date(b.date) - new Date(a.date)) // sort descending by date
  .slice(0, 3); 

  const recentGoal= state.goal.slice(0,3)
 

  return (
    <div className="px-4 space-y-12 min-h-screen animate-fade-in">

      <header className="flex justify-between items-center px-4">
        <h2 className="text-xl md:text-2xl font-semibold tracking-wide">Dashboard</h2>
       

       
      </header>
       {state.openExpenses && <Expenses dispatch={dispatch}/>}

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 pt-8 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-green-100 hover:bg-green-200 transition">
            <FiTrendingUp className="text-green-600 w-5 h-5 transition-transform hover:scale-110" />
          </div>
          <h3 className="text-sm md:text-xl font-medium text-gray-800">Total Balance</h3>
          <p className="mt-1 text-2xl md:text-3xl font-bold text-gray-900 tabular-nums">$12,340</p>
          <p className="text-xs lg:text-sm text-gray-400 mt-3">
            <span className="text-green-500 bg-green-200 hover:bg-green-300 transition-colors duration-200 px-2 py-1 rounded-md mr-2">12%</span> increase from last month
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 pt-8 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-blue-200 hover:bg-blue-300 transition">
            <FiDollarSign className="text-blue-600 w-5 h-5 transition-transform hover:scale-110" />
          </div>
          <h3 className="text-sm md:text-xl font-medium text-gray-800">Monthly Income</h3>
          <p className="mt-1 text-3xl font-bold text-gray-900 tabular-nums">$5,000</p>
          <p className="text-sm mt-3 text-gray-500 font-normal tracking-wide">Stable Income</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 pt-8 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-red-100 hover:bg-red-200 transition">
            <FiTrendingDown className="text-red-600 w-5 h-5 transition-transform hover:scale-110" />
          </div>
          <h3 className="text-sm md:text-xl font-medium text-gray-800">Monthly Expenses</h3>
          <p className="mt-1 text-3xl font-bold text-gray-900 tabular-nums">${totalExpenses}</p>
          <p className="text-xs lg:text-sm text-gray-400 mt-3">
            <span className="text-red-500 bg-red-200 hover:bg-red-300 transition-colors duration-200 px-2 py-1 rounded-md mr-2">8%</span> decrease from last month
          </p>
        </div>
      </div>

      {/* Middle Section: Cashflow + Budget Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Cashflow Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:col-span-2 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Cashflow Overview</h3>
              <p className="text-sm text-gray-500">Income vs Expenses</p>
            </div>
            <span className="text-sm text-gray-500">This Month</span>
          </div>
          <div className="h-56 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm transition-all duration-500">
            Chart goes here
          </div>
        </div>

        {/* Budget Usage */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Budget Usage</h3>
            <p className="text-sm text-gray-500">Monthly spending progress</p>
          </div>

          <div className="space-y-5">

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Food</span>
                <span className="text-gray-800 tabular-nums">$400 / $600</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full w-2/3 transition-all duration-700"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Transport</span>
                <span className="text-gray-800 tabular-nums">$250 / $400</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full w-1/2 transition-all duration-700"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Entertainment</span>
                <span className="text-gray-800 tabular-nums">$180 / $300</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full w-3/5 transition-all duration-700"></div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Transactions + Savings */}
      
      

<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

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



        {/* Savings / Goals */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
           <div className="flex justify-between items-center mb-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Recent Goal
        </h3>
        <p className="text-sm text-gray-500">
          Your latest goals
        </p>
      </div>
    </div>
          <div className="mb-6">
             {state.goal.length===0 ? <p className="text-center px-3 py-2 text-gray-600">No savings goals yet.</p>  :recentGoal.map((g) => {
  const Icon = g.icon;
  const percentage = Math.round((g.currentReach / g.intendedReach) * 100);

  return (
    <div
      key={g.id}
      className="p-4 rounded-lg hover:bg-gray-50 transition space-y-3"
    >
      {/* TOP ROW */}
      <div className="flex items-center justify-between">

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
              {g.subCategory && ` (${g.category})`}
            </p>
          </div>

        </div>

        {/* RIGHT */}
        <div className="text-right flex flex-row gap-2">
          <div>
          <p className="text-sm font-semibold text-gray-700">
            {percentage}%
          </p>
          <p className="text-xs text-gray-400">
            ${g.currentReach} / ${g.intendedReach}
          </p>
         </div>
         <div className="flex gap-2">
          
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
    
      
 
    </div>
  );
})}    

          </div>
        </div>
  </div>
  </div>
  );
}
