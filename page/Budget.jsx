function Budget() {
  return (
    <div className="p-6 space-y-6  min-h-screen">

      <h2 className="text-2xl font-semibold text-gray-800">Budget</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transition">

        {/* Total Budget */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow -translate-y-1 duration-200">
          <p className="text-sm text-gray-500">
            Total Budget Limits
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            $2,500
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Monthly Allocation
          </p>
        </div>


        {/* Remaining Balance */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <p className="text-sm text-gray-500">
            Remaining Balance
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            $850
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Left to Spend
          </p>
        </div>

      </div>


      {/* Budget Categories */}
      <div className="bg-white rounded-xl shadow-sm p-6  transition-shadow hover:shadow-lg hover:-translate-y-1  duration-300 ">

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Your Budget Categories
          </h2>

          <p className="text-sm text-gray-500">
            Manage your monthly budgets
          </p>
        </div>


        <div className="space-y-6">

          {/* Food */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">
                Food
              </p>

              <p className="text-sm text-gray-500">
                $600 / $800
              </p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: "75%" }}
              ></div>
            </div>
          </div>


          {/* Transportation */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">
                Transportation
              </p>

              <p className="text-sm text-gray-500">
                $300 / $400
              </p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-green-500 rounded-full transition-all duration-500"
                style={{ width: "70%" }}
              ></div>
            </div>
          </div>


          {/* Entertainment */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">
                Entertainment
              </p>

              <p className="text-sm text-gray-500">
                $150 / $200
              </p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-orange-500 rounded-full transition-all duration-500"
                style={{ width: "75%" }}
              ></div>
            </div>
          </div>


          {/* Shopping */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">
                Shopping
              </p>

              <p className="text-sm text-gray-500">
                $250 / $300
              </p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-purple-500 rounded-full transition-all duration-500"
                style={{ width: "83%" }}
              ></div>
            </div>
          </div>


          {/* Utilities */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">
                Utilities
              </p>

              <p className="text-sm text-gray-500">
                $120 / $200
              </p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-cyan-500 rounded-full transition-all duration-500"
                style={{ width: "60%" }}
              ></div>
            </div>
          </div>


          {/* Health */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">
                Health & Fitness
              </p>

              <p className="text-sm text-gray-500">
                $100 / $200
              </p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-red-400 rounded-full transition-all duration-500"
                style={{ width: "50%" }}
              ></div>
            </div>
          </div>

        </div>


        <div className="mt-6 text-center">
          <button className="text-blue-600 text-sm hover:underline transition">
            View All Budgets →
          </button>
        </div>

      </div>

    </div>
  );
}

export default Budget;
