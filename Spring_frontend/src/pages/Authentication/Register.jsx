import React from 'react'
import { useState } from 'react'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { Form, Field, ErrorMessage } from 'formik'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { useDispatch } from 'react-redux'
import { registerUserAction } from '../../Redux/Auth/auth.action'

const initialValues = { email: '', password: '', firstName: '', lastName: '', gender: '' }
const validationSchema = {
    email: Yup.string()
        .email('Invalid email format')
        .required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required')
}

const Register = () => {
    const [Gender, setGender] = useState("")
    const [formvalue, setformvalue] = useState();

    const dispatch=useDispatch();
    

    const handleSubmit = (values) => {
        values.gender = Gender;
        console.log("Form submitted", values);
        dispatch(registerUserAction({data: values}));
    }

    const handleGenderSubmit = (event) => {
        setGender(event.target.value);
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
                            <Field className="input border-2 border-gray-300 p-2 rounded-md" name="firstName" type="text" placeholder="First Name" variant="outlined" fullwidth="true" />
                            <ErrorMessage name="firstName" component="div" className="text-red-500" />
                        </div>
                        <div className="space-y-5">
                            <Field className="input border-2 border-gray-300 p-2 rounded-md" name="lastName" type="text" placeholder="Last Name" variant="outlined" fullwidth="true" />
                            <ErrorMessage name="lastName" component="div" className="text-red-500" />
                        </div>
                        <div className="space-y-5">
                            <Field className="input border-2 border-gray-300 p-2 rounded-md" name="email" type="email" placeholder="Email" variant="outlined" fullwidth="true" />
                            <ErrorMessage name="email" component="div" className="text-red-500" />
                        </div>
                        <div className='space-y-5'>
                            <Field className="input border-2 border-gray-300 p-2 rounded-md " name="password" type="password" placeholder="Password" variant="outlined" fullwidth="true" />
                            <ErrorMessage name="password" component="div" className="text-red-500" />
                        </div>
                        <RadioGroup
                            row
                            aria-label="gender"
                            name="gender"
                            onChange={handleGenderSubmit}
                        >
                            <FormControlLabel value="female" control={<Radio />} label="Female" />
                            <FormControlLabel value="male" control={<Radio />} label="Male" />
                            <FormControlLabel value="other" control={<Radio />} label="Other" />
                            {/* <FormControlLabel
                                value="disabled"
                                disabled
                                control={<Radio />}
                                label="other"
                            /> */}
                            <ErrorMessage name="gender" component="div" className="text-red-500" />
                        </RadioGroup>
                        <div className='flex items-center gap-2'>
                            <button className="cursor-pointer bg-blue-500 text-white p-2 rounded-md" type="submit">Register</button>
                        </div>
                    </div>
                </Form>
            </Formik>
        </>
    )
}

export default Register
