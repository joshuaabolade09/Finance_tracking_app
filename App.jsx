import './index.css'

import DashboardLayout from './components/DashboardLayout';
import { BrowserRouter, Routes, Route, Router} from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Login from './page/Login';
import Budget from './page/Budget';
import Reports from './page/Reports';
import Savings from './page/Savings';
import Transactions from './page/Transactions';
import Dashboard from './page/Dashboard';
import NotFound from './page/NotFound';
import { useReducer } from 'react';
import { uiReducer, initialState } from './Reducer/Reducer';




function App() {
  const [state, dispatch]= useReducer (uiReducer, initialState)
  return (
    <BrowserRouter>
  
      <Routes>

        <Route element={<DashboardLayout state={state} dispatch={dispatch}/>}>
        <Route path='/' element={<Dashboard state={state} dispatch={dispatch}/>}/>
        <Route path='/budgets' element={<Budget state={state} dispatch={dispatch}/>}/>
        <Route path='/reports' element={<Reports state={state} dispatch={dispatch}/>}/>
           <Route path='/savings' element={<Savings state={state} dispatch={dispatch}/>}/>
           <Route path='/transactions' element={<Transactions state={state} dispatch={dispatch} />}/>
             <Route path='*' element={<NotFound/>}/>
        </Route>
        

      </Routes>
    
    
    
    </BrowserRouter>
 
  
  );

}

export default App;