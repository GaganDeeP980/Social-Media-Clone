import React from 'react'
import Login from './Login.jsx'
import Register from './Register.jsx'
const Authentication = () => {
    return (
        <div className="flex h-screen">
            {/* Left side - 60% */}
            <div className="w-[60%]">
                <img
                    className="h-full w-full object-cover"
                    src="https://bernardmarr.com/wp-content/uploads/2022/02/What-Is-Social-Media-2.0-Simple-Explanation-And-Examples.jpg"
                    alt="Social media"
                />
            </div>

            {/* Right side - 40% */}
            <div className="w-[40%] flex flex-col justify-center items-center bg-white">
                <div className="flex flex-col justify-center items-center w-[80%] h-[80%] p-4 shadow-black shadow-md rounded-2xl">
                    <h1 className="text-4xl font-bold mb-4">Social Media</h1>
                    <p className="text-gray-600 mb-6">Welcome back! Please log in.</p>
                    <div className='mt-[20%] flex flex-col items-center'>
                        <Login />
                        {/* <Register /> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Authentication

