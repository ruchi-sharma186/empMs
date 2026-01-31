import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeEditPopup } from '../store/slice/PopUp'
import { editEmployees } from '../store/slice/EmpThunk'
import { toast } from 'react-toastify'

const EditProp = () => {
  const dispatch = useDispatch()
  const editpop = useSelector(state => state.popup.editPopup)

  // Local form state
  const [formDetails, setFormDetails] = useState({
    profile_image: "",
    name: "",
    email: "",
    bio: "",
  })

  // Update form state when popup data changes
  useEffect(() => {
    if (editpop) {
      setFormDetails({
        profile_image: "",           
        name: editpop.name || "",
        email: editpop.email || "",
        bio: editpop.bio || "",
      })
    }
  }, [editpop])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormDetails({
      ...formDetails,
      [name]: files ? files[0] : value
    })
  }

  const handleSubmit = async () => {
    if (!editpop) return
    try {
      await dispatch(editEmployees({ id: editpop._id, details: formDetails }))
      dispatch(closeEditPopup())
      toast.success("Employee updated successfully!")
    } catch (err) {
      toast.error("Failed to update employee")
    }
  }
  if (!editpop) return null

  return (
<div
  onClick={() => dispatch(closeEditPopup())}
  className="fixed top-0 left-0 w-full h-full bg-black/50 z-50 flex items-center justify-center p-4"
>
  <fieldset
    onClick={(e) => e.stopPropagation()}
    className="bg-white rounded-xl shadow-lg w-full max-w-4xl flex flex-col md:flex-row overflow-hidden"
  >
    {/* Left Side: Form */}
    <div className="flex-1 p-6 space-y-4 bg-gray-50">
      <div className="text-2xl font-semibold text-gray-800 mb-2">Edit Employee</div>

      
      <label className="label font-medium text-gray-700">Name</label>
      <input
        name="name"
        type="text"
        className="input input-bordered w-full"
        value={formDetails.name}
        onChange={handleChange}
      />

      <label className="label font-medium text-gray-700">Email</label>
      <input
        name="email"
        type="email"
        className="input input-bordered w-full"
        value={formDetails.email}
        onChange={handleChange}
      />

      <label className="label font-medium text-gray-700">Bio</label>
      <textarea
        name="bio"
        className="input input-bordered w-full h-24 resize-none"
        value={formDetails.bio}
        onChange={handleChange}
      ></textarea>

      <button
        onClick={handleSubmit}
        className="btn btn-primary w-full mt-4 "
      >
        Submit
      </button>
    </div>

    {/* Right Side: Current Profile Image */}
    <div className="flex-1 p-6 flex flex-col items-center justify-center bg-gray-100">
 
  
        <img className="w-70% h-70% "

          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCYRYvYYeRSjP_uIyyQwKlDKZ1scR5Q-xnaA&s"
          alt="Profile"
        />
   
    </div>
  </fieldset>
</div>
   
  )
}

export default EditProp
