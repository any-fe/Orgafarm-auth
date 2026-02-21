import React, { useState } from 'react';
import './main.css';
import { NavLink } from 'react-router-dom';
import RightImg from '../../assets/images/Image.png';
import EyesImg from '../../assets/images/Eyes.png';

const RegisterPage = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showError, setShowError] = useState(false);

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    const handleConfirmPasswordChange = (e) => {
        const value = e.target.value;
        setConfirmPassword(value);

        if (password && value && password !== value) {
            setShowError(true);
        } else {
            setShowError(false);
        }
    };

    return (
        <>
            <div className="register-card d-flex justify-content-between">
                <div className="card-left col-6 d-flex flex-column align-items-center justify-content-center">
                    <h2 className='card-left-text fw-bold'>Join <span className='card-left-span fw-bold'>OrgaFarm</span></h2>
                    <h1 className='card-left-title fw-medium col-6'>Register</h1>

                    <form target='_blank' action="https://yuksalish-form-tester.vercel.app/">

                        <div className="input-box mt-2">
                            <input className='input-start fw-medium px-3 py-2' type="text" name='Full Name' placeholder='Full Name' required />
                        </div>

                        <div className="input-box mt-2">
                            <input className='input-start fw-medium px-3 py-2' type="email" name='Email' placeholder='Email' required />
                        </div>

                        <div className="input-box d-flex mt-2">
                            <input className='input-start px-3 py-2 fw-medium'  value={password}
                                onChange={handlePasswordChange} type="password" name='Password' placeholder='Password' required />
                            <img className='eyesImg mt-1' src={EyesImg} alt="eyesImg" />
                        </div>

                        <div className="input-box d-flex mt-2">
                            <input className='input-start px-3 py-2 fw-medium' value={confirmPassword}
                                    onChange={handleConfirmPasswordChange}  type="password" name='Confirm Password' placeholder='Confirm Password' required />
                            <img className='eyesImg mt-1' src={EyesImg} alt="eyesImg" />
                        </div>

                        {showError && (
                                <span className="text-danger" style={{ fontSize: '12px' }}>
                                    Parollar bir xil emas! Iltimos, qayta urinib ko'ring.
                                </span>
                            )}

                        <div className='register-btn mt-2'>
                            <button className='register-button' type="submit">Register</button>
                        </div>
                    </form>

                    <div className='bottom-box d-flex mt-1'>
                        <h5 className='bottom-subtitle fw-medium mt-1'>Already have an account?</h5>
                        <NavLink className="bottom-text text-decoration-none fw-medium ms-1" to="/">Login</NavLink>
                    </div>
                </div>
                <div className="card-right col-6 d-flex d-none d-md-flex">
                    <img className='card-right-img w-100 img-fluid' src={RightImg} alt="Right images" />
                </div>
            </div>
        </>
    );
};

export default RegisterPage;
