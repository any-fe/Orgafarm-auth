import React from 'react';
import './index.css';
import { NavLink } from 'react-router-dom';
import RightImg from '../../assets/images/Image.png';
import EyesImg from '../../assets/images/Eyes.png';

const index = () => {
    
    return (
        <>
            <div className="login-card d-flex justify-content-between">
                <div className="card-left col-6 d-flex flex-column align-items-center justify-content-center">
                        <h2 className='card-left-text fw-bold'>Welcome back to <span className='card-left-span fw-bold'>OrgaFarm</span></h2>
                        <h1 className='card-left-title mt-4 fw-medium col-6'>Login</h1>

                        <form target='_blank' action="https://yuksalish-form-tester.vercel.app/">

                        <div className="input-box mt-4">
                            <input className='input-start fw-medium px-3 py-2' type="text" name='Email' placeholder='Email' required />
                        </div>

                        <div className="input-box d-flex mt-2">
                            <input className='input-start px-3 py-2 fw-medium' type="password" name='Password' placeholder='Password' required />
                            <img className='eyesImg mt-1' src={EyesImg} alt="eyesImg" />
                        </div>

                        <div className='forgot-password d-flex d-flex-row justify-content-between mt-2'>
                            <label>
                                <input className='input-checkbox fw-medium' type="checkbox" /> Remember me
                            </label>
                            <NavLink to='/ForgotPassword' className='Forget-text text-decoration-none fw-medium'>Forget Password?</NavLink>
                        </div>

                        <div className='login-btn mt-3'>
                            <button className='login-button' type="submit">Login</button>
                        </div> 
                        </form>

                        <div className='bottom-box d-flex mt-3'>
                            <h5 className='bottom-subtitle fw-light'>Don’t have an account?</h5>
                            <NavLink className="bottom-text text-decoration-none fw-medium ms-1" to="/RegisterPage">Get Started</NavLink>
                        </div>

                    </div>  
                    <div className="card-right col-6  d-flex d-none d-md-flex">
                        <img className='card-right-img w-100  img-fluid' src={RightImg} alt="Right images" />
                    </div>
                
                </div> 
        </>
    );
};

export default index;