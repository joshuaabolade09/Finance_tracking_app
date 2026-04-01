import { DollarSign, LampDesk, Plane, PlayCircleIcon, ShoppingCart, SidebarOpen } from "lucide-react";
import { useReducer } from "react";
import { SiNetflix } from "react-icons/si";
import { FiPlus, FiDollarSign, FiTrendingUp, FiTrendingDown } from "react-icons/fi";
import { FiShoppingCart, FiTrash2 } from "react-icons/fi";


export const initialState={
    sidebarOpen:false,
    transactionModal:false,
    goalModal:false,
    openProfile: false,
    openExpenses:false,
    transactions:[
        {
            id:1,
            name:"Netflix Subscription",
            category:"Entertainment",
            amount:15,
            date:'2024-03-31',
            type:"Expense",
            icon:SiNetflix
        },
          {
            id:2,
            name:"Salary",
            category:"Income",
            amount:15,
            date:'2024-03-31',
            type:"Income",
            icon:DollarSign
        },
          {
            id:3,
            name:"Grocery Store",
            category:"Food",
            amount:82,
            date:'2024-03-28',
            type:"Expense",
            icon:ShoppingCart
        },
    
    ],
     filter:"All",
     currentPage:1,
     itemsPerPage:4,
     editingTransaction:null,
     sortBy:"date",
     sortOrder:'asc',
     searchText:"",
     editingGoal:null,
     goal:
     [
     {
        id:1,
        goalName:"Vacation",
        currentReach:1200,
        intendedReach:2000,
        percentageGoal:"60%",
        ProjectedDate:"13-02-26",
        category:"Rest",
        subCategory:"Rent",
        icon:Plane,
        color: { bg: "bg-red-100", text:"text-red-600"}
       

     },
         { id:2,
        goalName:"Laptop",
        currentReach:800,
        intendedReach:1500,
        percentageGoal:"53%",
        ProjectedDate:"17-09-26",
        category:"Technology",
        subCategory:"Rent",
        icon:LampDesk,
        color: { bg: "bg-blue-100", text:"text-blue-600"}

     },
       { id:3,
        goalName:"Emergency Fund",
        currentReach:500,
        intendedReach:3000,
        percentageGoal:"17%",
        ProjectedDate:"13-07-26",
        icon:PlayCircleIcon,
        color: { bg: "bg-green-100", text: "text-green-600" },
       category:"Savings",
        subCategory:"Rent"
        

     },
    
    ],
     addgoalIncomeModal:false,
     
    
}

export function uiReducer(state, action){
    switch(action.type){
      case"OPEN_SIDEBAR":
      return {...state, sidebarOpen:true}
    
    case"CLOSE_SIDEBAR":
        return {...state, sidebarOpen:false}

    case"OPEN_TRANSACTION":
    return {...state, transactionModal:true, editingTransaction:null}

    case "CLOSE_TRANSACTION":
    return {...state, transactionModal:false}

    case"OPEN_EXPENSES":
    return {...state, openExpenses:true }

      case"CLOSE_EXPENSES":
    return {...state, openExpenses:false }

    case "OPEN_GOAL":
        return{...state, goalModal:true}

        case "CLOSE_GOAL":
            return {...state, goalModal:false}
        case "OPEN_PROFILE":
            return {...state, openProfile:true}
             case "CLOSE_PROFILE":
            return {...state, openProfile:false}  
            
            case"ADD_TRANSACTION":
            return {
                ...state,
                transactions:[...state.transactions, action.payload]
            }
            case "All" :
                return {
                    ...state,
                    filter:"All"
                 }

            case "FILTER_INCOME":
                return{
                    ...state,
                filter:"Income"

                }
                 case "FILTER_EXPENSES":
                return{
                    ...state,
                filter:"Expense"

                }
                case"SET_PAGE":
                return {
                  ...state,
                  currentPage: action.payload

            }
            case"DELETE_TRANSACTION":
            return{
                ...state,
                transactions:state.transactions.filter(id=> id.id!==action.payload)
                
            }
            case "EDIT_TRANSACTION":
                return {
                    ...state,
                    editingTransaction:action.payload,
                    transactionModal:true,
                }
                case "UPDATE_TRANSACTION":
                    return {
                        ...state,
                         transactions:state.transactions.map((t)=> t.id===action.payload.id? action.payload: t),
                                     editingTransaction:null
                    }

                    case "SET_SORT":
                        return {
                            ...state,
                            sortBy:action.payload
                        }

                        case "TOGGLE_SORT_ORDER":
                            return {
                                ...state,
                                sortOrder: state.sortOrder=== 'asc' ? 'dec' : "asc"
                            }
                            case "SEARCH_TEXT":
                                return {
                                    ...state,
                                    searchText:action.payload

                                }
                                case"ADD_GOAL":
                                return {
                                    ...state,
                                    goal:[...state.goal, action.payload]
                                }
                                case "EDIT_GOAL":
                                    return {
                                        ...state,
                                        editingGoal:action.payload,
                                        goalModal:true


                                    }
                              case "UPDATE_GOAL":
                                return {...state,
                                    goal: state.goal.map((t)=> t.id=== action.payload.id ? action.payload:t),
                                    editingGoal:null
                                }
                                case "DELETE_GOAL":
                                    return {
                                        ...state,
                                        goal:state.goal.filter((g)=> g.id!==action.payload),
                                           transactions:state.transactions.filter(id=> id.id!==action.payload)
                                    }
                                    case "ADD_GOAL_INCOME":
                                        return {
                                            ...state,
                                            addgoalIncomeModal:true,
                                            editingGoal:action.payload
                                            
                                        }
                                          case "DELETE_GOAL_INCOME_MODAL":
                                        return {
                                            ...state,
                                            addgoalIncomeModal:false
                                            
                                        }
                                  case "ADD_GOAL_AMOUNT":
  return {
    ...state,
    goal: state.goal.map((curr) => {
      if (curr.id !== action.payload.id) return curr;

      const newAmount = curr.currentReach + action.payload.currentReach;

      return {
        ...curr,
        currentReach:
          newAmount > curr.intendedReach
            ? curr.intendedReach
            : newAmount,
      };
    }),
  };
                                        
    
    default:
    return state 

    }
    
}


