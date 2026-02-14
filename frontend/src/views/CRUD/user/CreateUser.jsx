import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiClient from "../../../services/apiClient";  // Import your API client (axios or similar)

export default function CreateUser({ isOpen, onClose }) {
    const [values, setValues] = useState({
        firstname: "",
        lastname: "",
        gender: "",
        password: "",
        dob: "",
        username: "",
        usertype: "",
        status: "",
        phone: "",
        email: "",
        department: "",
        role: "",
        remember_token:"null"
    });

    const [errorMessage, setErrorMessage] = useState('');
    const [passwordError, setPasswordError] = useState(''); // For password confirmation errors

    // Reset form data
    const resetForm = () => {
        setValues({
          firstname: "",
        lastname: "",
        gender: "",
        password: "",
        dob: "",
        username: "",
        usertype: "",
        status: "",
        phone: "",
        email: "",
        department: "",
        role: "",
        remember_token:"null"
        });
        setErrorMessage('');
        setPasswordError(''); // Reset password error
    };

    const navigate = useNavigate();

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();

        // Check if password and password confirmation match
        if (values.password !== values.password_confirmation) {
            setPasswordError("លេខសម្ងាត់មិនត្រូវគ្នា!");
            return;
        } else {
            setPasswordError('');
        }

        const userData = { ...values };

        console.log('Payload being sent:', userData);

        apiClient.post('/users', userData)  // Adjust your API endpoint accordingly
            .then(res => {
                console.log(res);
                setErrorMessage('');
                navigate('/admin/users');
                onClose();
            })
            .catch(err => {
                console.log('Error:', err);
                if (err.response) {
                    if (err.response.status === 422) {
                        const errorMessage = err.response.data.errors.UserName
                            ? 'ឈ្មោះអ្នកប្រើប្រាស់មានរួចហើយ!'
                            : 'មានបញ្ហា!';
                        setErrorMessage(errorMessage);
                    } else {
                        setErrorMessage('មានកំហុសបណ្តាលអោយមិនអាចបង្កើតបាន!');
                    }
                } else {
                    setErrorMessage('កំហុសបណ្តាលអោយមិនអាចធ្វើការតភ្ជាប់បាន!');
                }
            });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
            <div className="bg-white p-6 rounded-lg w-[60%] mx-4 shadow-lg h-auto">
                <h3 className="text-md mb-4 text-center font-suwannaphum">បង្កើតអ្នកប្រើប្រាស់</h3>

                {errorMessage && (
                    <div className="bg-red-100 text-red-700 p-2 mb-4 rounded text-sm font-suwannaphum text-center">
                        {errorMessage}
                    </div>
                )}

                {passwordError && (
                    <div className="bg-red-100 text-red-700 p-2 mb-4 rounded text-sm font-suwannaphum text-center">
                        {passwordError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="f_name">
                                First Name *
                            </label>
                            <input
                                type="text"
                                name="f_name"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="First Name"
                                onChange={(e) => setValues({ ...values, firstname: e.target.value })}
                                value={values.firstname}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="l_name">
                                Last Name *
                            </label>
                            <input
                                type="text"
                                name="l_name"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Last Name"
                                onChange={(e) => setValues({ ...values, lastname: e.target.value })}
                                value={values.lastname}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="UserName">
                                Username *
                            </label>
                            <input
                                type="text"
                                name="UserName"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Username"
                                onChange={(e) => setValues({ ...values, username: e.target.value })}
                                value={values.username}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="gender">
                                Gender
                            </label>
                            <select
                                name="gender"
                                value={values.gender}
                                onChange={(e) => setValues({ ...values, gender: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="password">
                                Password *
                            </label>
                            <input
                                type="password"
                                name="password"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Password"
                                onChange={(e) => setValues({ ...values, password: e.target.value })}
                                value={values.password}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="password_confirmation">
                                Confirm Password *
                            </label>
                            <input
                                type="password"
                                name="password_confirmation"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Confirm Password"
                                onChange={(e) => setValues({ ...values, password_confirmation: e.target.value })}
                                value={values.password_confirmation}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="dob">
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                name="dob"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                onChange={(e) => setValues({ ...values, dob: e.target.value })}
                                value={values.dob}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="usertype">
                                User Type *
                            </label>
                            <select
                                name="usertype"
                                value={values.usertype}
                                onChange={(e) => setValues({ ...values, usertype: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            >
                                <option value="">Select User Type</option>
                                <option value="User">User</option>
                                <option value="Admin">Admin</option>
                                <option value="Co-Admin">Co-Admin</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="Phone">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="Phone"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Phone Number"
                                onChange={(e) => setValues({ ...values, phone: e.target.value })}
                                value={values.phone}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="Email">
                                Email
                            </label>
                            <input
                                type="email"
                                name="Email"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Email"
                                onChange={(e) => setValues({ ...values, email: e.target.value })}
                                value={values.email}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="Status">
                                Status *
                            </label>
                            <select
                                name="Status"
                                value={values.status}
                                onChange={(e) => setValues({ ...values, status: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            >
                                <option value="">Select Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="Department">
                                Department
                            </label>
                            <input
                                type="text"
                                name="Department"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Department"
                                onChange={(e) => setValues({ ...values, department: e.target.value })}
                                value={values.department}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700" htmlFor="RoleName">
                                Role
                            </label>
                            <input
                                type="text"
                                name="RoleName"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Role"
                                onChange={(e) => setValues({ ...values, role: e.target.value })}
                                value={values.role}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-2 mt-4">
                        <Link to="/admin/users">
                            <button
                                type="button"
                                onClick={() => {
                                    onClose();
                                    resetForm();
                                }}
                                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition font-suwannaphum text-sm"
                            >
                                ថយក្រោយ
                            </button>
                        </Link>

                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-suwannaphum text-sm"
                        >
                            បង្កើតថ្មី
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
