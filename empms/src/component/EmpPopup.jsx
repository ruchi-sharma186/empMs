import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeEmployeePopup } from '../store/slice/PopUp'
import { getEmployees, postEmployees } from '../store/slice/EmpThunk'
import { toast } from 'react-toastify'

const EmpPopup = () => {
    const [formDetails, setFormDetails] = useState({
        profile_image: "",
        name: "",
        email: "",
        bio: "",
    })

    const dispatch = useDispatch()
     
    const popup = useSelector(state => state.popup.employeePopup)
    const employees = useSelector(state => state.employee.employees) // all employees array

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormDetails({
            ...formDetails,
            [name]: value
        })
    }

    const handleSubmit = async () => {
        //  Check required fields
        if (!formDetails.name.trim() || !formDetails.email.trim() || !formDetails.bio.trim()) {
            toast.error("All fields are required!")
            return
        }

        //  Check if email already exists
        const emailExists = employees?.some(
            emp => emp.email.toLowerCase() === formDetails.email.toLowerCase()
        )
        if (emailExists) {
            toast.error("Email already exists!")
            return
        }

        // Submit
        try {
            // Dispatch postEmployees to add new employee
            await dispatch(postEmployees(formDetails))

            // Refresh employee list immediately after adding
            dispatch(getEmployees())

            // Close popup
            dispatch(closeEmployeePopup())
            toast.success("Employee added successfully!")
        } catch (err) {
            toast.error("Failed to add employee")
        }
    }

    if (!popup) return null

    return (
        <div
            onClick={() => dispatch(closeEmployeePopup())}
            className="fixed top-0 left-0 w-full h-full bg-blue-950/80 z-50 flex items-center justify-center p-4"
        >
            <fieldset
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-xl shadow-lg w-full max-w-4xl flex flex-col md:flex-row overflow-hidden"
            >
                {/* LEFT SIDE — FORM */}
                <div className="flex-1 p-6 bg-gray-50 rounded-l-lg shadow-lg flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Employee Details</h2>

                        <div className="mb-4">
                            <label className="label font-medium text-gray-700">Name</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Name"
                                value={formDetails.name}
                                className="input input-bordered w-full"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="label font-medium text-gray-700">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={formDetails.email}
                                className="input input-bordered w-full"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-6">
                            <label className="label font-medium text-gray-700">Bio</label>
                            <textarea
                                name="bio"
                                placeholder="Bio"
                                value={formDetails.bio}
                                className="input input-bordered w-full"
                                onChange={handleChange}
                            ></textarea>
                        </div>
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="btn btn-primary w-full mt-4"
                    >
                        Submit
                    </button>
                </div>

                {/* RIGHT SIDE — IMAGE */}
                <div className="flex-1 flex items-center justify-center bg-gray-100">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEg1hR2mRi5_6klEMC0LE5hmlRvKZm3vWv_HWLbxESTw&s"
                        alt="Profile Preview"
                        className="w-full h-full object-cover"
                    />
                </div>
            </fieldset>
        </div>
    )
}

export default EmpPopup
