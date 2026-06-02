import React from 'react'
import { useState } from 'react'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { Form, Field, ErrorMessage } from 'formik'
import { useDispatch } from 'react-redux'
import { loginUserAction } from '../../Redux/Auth/auth.action.jsx'

const initialValues = { email: '', password: '' }
const validationSchema = {
    email: Yup.string()
        .email('Invalid email format')
        .required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required')
}

const Login = () => {
    const [formvalue, setformvalue] = useState()
    const dispatch=useDispatch();

    const handleSubmit = (values) => {
    console.log("Form submitted", values);
    dispatch(loginUserAction({data: values}));
}

    return (
        <>
            <Formik onSubmit={handleSubmit}
                initialValues={initialValues}
                // validationSchema={validationSchema}
>
                <Form>
                    <div className='flex flex-col items-center gap-2'>
                        
                    <div className="space-y-5">
                        <Field className="input border-2 border-gray-300 p-2 rounded-md" name="email" type="email" placeholder="Email" variant="outlined" fullwidth="true" />
                        <ErrorMessage name="email" component="div" className="text-red-500" />
                    </div>
                    <div className='space-y-5'>
                        <Field className="input border-2 border-gray-300 p-2 rounded-md " name="password" type="password" placeholder="Password" variant="outlined" fullwidth="true" />
                        <ErrorMessage name="password" component="div" className="text-red-500" />
                    </div>
                    <div className='flex items-center gap-2'>
                    <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">Login</button>
                    </div>
                    </div>
                </Form>
            </Formik>
        </>
    )
}

export default Login

