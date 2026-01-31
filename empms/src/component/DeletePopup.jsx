import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { openDeletePopup, closeDeletePopup, popupSlice } from '../store/slice/PopUp'
import { deleteEmployees } from '../store/slice/EmpThunk'
import { toast } from 'react-toastify'

const DeletePopup = () => {
  const dispatch = useDispatch()
  const deletpopup = useSelector(state => state.popup.deletePopup)

  const handleConfirm = async () => {
    try {
      await dispatch(deleteEmployees(deletpopup)) // ✅ correct _id
      dispatch(closeDeletePopup())
      toast.success("Employee deleted successfully!")
    } catch (err) {
      toast.error("Failed to delete employee")
    }
  }

  if (!deletpopup) return null

  return (
    <div
      onClick={() => dispatch(closeDeletePopup())}
      className='fixed top-0 left-0 w-full h-full bg-blue-950/80 z-20 flex items-center justify-center'
    >
      <div onClick={(e) => e.stopPropagation()} className="card w-96 bg-base-100 card-sm shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Delete</h2>
          <p>Are you sure you want to delete this?</p>
          <div className="justify-end card-actions">
            <button onClick={() => dispatch(closeDeletePopup())} className="btn btn-primary">No</button>
            <button onClick={handleConfirm} className="btn btn-primary">Yes</button>
          </div>
        </div>
      </div>
    </div>
  )
}


export default DeletePopup
