import { useEffect, useState } from 'react'
import {ToastContainer} from 'react-toastify'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Transactions from './pages/Transactions'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import AddTransaction from './pages/AddTransaction'
import TransactionDetails from './pages/TransactionDetails'
import NotFound from './pages/NotFound'
import Layout from './layouts/Layout'
import ManageTransaction from './pages/ManageTransaction'
import './App.css'
function App() {
  
  return (
    <>
      <BrowserRouter>
      <div className='flex min-h-screen theme'>
          <main className="flex-1 bg-white dark:bg-slate-950">
            <Routes className="">
              <Route element={<Layout/>}>
                  <Route path='/' element={<Dashboard/>}></Route>
                  <Route path='/transactions' element={<Transactions/>}></Route>
                  <Route path='/addTransaction' element={<AddTransaction/>}/>
                  <Route path='/transactionDetails/:id' element={<TransactionDetails/>}/>
                  <Route path='/settings' element={<Settings/>}></Route>
                  <Route path='/manageTransaction' element={<ManageTransaction/>}/>
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ToastContainer position='bottom-right' autoClose={1500} theme='dark'/>
          </main>
      </div>
      </BrowserRouter>
    </>
  )
}

export default App
