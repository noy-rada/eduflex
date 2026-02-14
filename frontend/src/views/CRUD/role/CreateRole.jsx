import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiClient from "../../../services/apiClient";

export default function CreateRole({ isOpen, onClose }) {
    const [values, setValues] = useState({
        name: '',
        description: ''
    });

    const [errorMessage, setErrorMessage] = useState('');

    // Reset form data
    const resetForm = () => {
        setValues({
            name: '',
            description: ''
        });
        setErrorMessage('');
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();

        const roleData = {
            name: values.name,
            description: values.description
        };
        console.log('Payload being sent:', roleData);

        apiClient.post('/roles', roleData)
            .then(res => {
                console.log(res);

                setErrorMessage('');

                window.location.reload(); 

                onClose();
            })
            .catch(err => {
                console.log('Error:', err);
                if (err.response) {
                    if (err.response.status === 422) {
                        const errorMessage = err.response.data.errors.name
                            ? 'តូនាទីនេះមានរួចហើយ!'
                            : 'មានបញ្ហាមិនទាន់បានដោះស្រាយ!';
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
        <>
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
                <div className="bg-white p-6 rounded-lg w-[40%] mx-4 shadow-lg h-[50%]">
                    <h3 className="text-md mb-4 text-center font-suwannaphum">បង្កើតតួនាទី</h3>

                    {errorMessage && (
                        <div className="bg-red-100 text-red-700 p-2 mb-4 rounded text-sm font-suwannaphum text-center">
                            {errorMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-suwannaphum text-sm mb-1" htmlFor="name">
                                ឈ្មោះ
                            </label>
                            <input
                                type="text"
                                name="name"
                                className="w-full p-2 border form-control border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                onChange={e => setValues({ ...values, name: e.target.value })}
                                value={values.name}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-suwannaphum text-sm mb-1" htmlFor="description">
                                ពិពណ៌នា
                            </label>
                            <textarea
                                name="description"
                                className="w-full h-32 p-2 border border-gray-300 form-control rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                onChange={e => setValues({ ...values, description: e.target.value })}
                                value={values.description}
                                required
                            ></textarea>
                        </div>

                        <div className="flex justify-end space-x-2 mt-4">
                            <Link to="/admin/users-role">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onClose();
                                        resetForm();
                                    }}
                                    className='bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition font-suwannaphum text-sm'>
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
        </>
    );
}
