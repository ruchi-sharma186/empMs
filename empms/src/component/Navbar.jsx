import React from 'react'
import Layout from './Layout'

import { useDispatch } from 'react-redux';
import { openEmployeePopup } from '../store/slice/PopUp';
import { FiUserPlus } from "react-icons/fi";



const Navbar = () => {

  const dispatch = useDispatch()


  return (
    <Layout>
 <div className="bg-cyan-100 sticky top-0 z-10 shadow">
  <div className="navbar bg-cyan-100 px-6 md:px-12">
   
    <div className="navbar-start">
      <a
        className="text-3xl font-bold text-blue-600 font-sans hover:text-blue-800 transition-colors duration-300 tracking-wider"
      >
        EmpMS
      </a>
    </div>

   
    <div className="navbar-end">
      <button 
        onClick={() => dispatch(openEmployeePopup())} 
        className="btn btn-ghost btn-circle hover:bg-blue-100 transition-colors duration-300"
      >
        <FiUserPlus className="text-3xl text-blue-600" />
      </button>
    </div>
  </div>
</div>

    </Layout>
  )
}

export default Navbar
