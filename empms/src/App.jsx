import React, { useEffect } from 'react'
import Navbar from './component/Navbar'
import EmpList from './component/EmpList'
import EmpPopup from './component/EmpPopup'
import DeletePopup from './component/DeletePopup'
import EditProp from './component/EditProp'
import { useDispatch } from 'react-redux'
import { getEmployees } from './store/slice/EmpThunk'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App = () => {
  const dispatch = useDispatch()

useEffect(() => {
  dispatch(getEmployees())
}, [])



  return (
    <div >
      <EmpPopup />
      <DeletePopup />
      <EditProp />
      <Navbar />
      <EmpList />
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  )
}

export default App
