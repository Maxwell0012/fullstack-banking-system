import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthForm.css';

function RegisterPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        password: '',
        confirmPassword: '',
        address: '',
        district: '',
        state: '',
        pincode: '',
        gender: '',
        idNumber: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/api/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    password: formData.password,
                    address: formData.address,
                    district: formData.district,
                    state: formData.state,
                    pincode: formData.pincode,
                    gender: formData.gender,
                    idNumber: formData.idNumber
                })
            });

            if (!response.ok) {
                const errorText = await response.text();
                 try {
                    const errorJson = JSON.parse(errorText);
                    throw new Error(errorJson.message || 'Failed to register');
                } catch (jsonError) {
                    throw new Error(errorText || 'Failed to register');
                }
            }
            
            // --- THIS IS THE UPDATED PART ---
            const newUser = await response.json();
            alert(`Registration successful! Your new User ID is: ${newUser.id}. Please use it to log in.`);
            navigate('/login'); // Redirect to login page on success

        } catch (error) {
            console.error('Registration failed:', error);
            alert(`Registration failed: ${error.message}`);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form register-form" onSubmit={handleRegister}>
                <h2>Create Your JLM Bank Account</h2>

                <div className="form-row">
                    <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
                    <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
                </div>
                <textarea name="address" placeholder="Full Address" rows="3" value={formData.address} onChange={handleChange} required></textarea>
                <div className="form-row">
                    <input type="text" name="district" placeholder="District" value={formData.district} onChange={handleChange} required />
                    <input type="text" name="state" placeholder="State" value={formData.state} onChange={handleChange} required />
                </div>
                <div className="form-row">
                    <input type="text" name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required />
                    <select name="gender" value={formData.gender} onChange={handleChange} required>
                        <option value="" disabled>Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <input type="text" name="idNumber" placeholder="Aadhar/PAN Number" value={formData.idNumber} onChange={handleChange} required />
                <hr className="divider" />
                <input type="password" name="password" placeholder="Create Password" value={formData.password} onChange={handleChange} required />
                <input type="password" name="confirmPassword" placeholder="Re-enter Password" value={formData.confirmPassword} onChange={handleChange} required />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default RegisterPage;