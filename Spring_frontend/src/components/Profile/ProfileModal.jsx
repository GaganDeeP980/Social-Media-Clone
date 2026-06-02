import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import { updateProfileAction } from '../../Redux/Auth/auth.action';
import { Avatar, IconButton, Input } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'scroll',
};

export default function ProfileModal({ open, handleClose, auth }) {

  const dispatch = useDispatch();
  const handleSubmit = (values) => {
    // dispatch some action
    console.log("values", values);
  }

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
    },
    onSubmit: (values) => {
      handleSubmit(values);
      dispatch(updateProfileAction(values, localStorage.getItem("jwt")));
      handleClose();
    },
  });

  return (
    <div>
      {/* <Button onClick={handleOpen}>Open modal</Button> */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={formik.handleSubmit}>
            <div className="flex items-center justify-between">
              <div className='flex items-center space-x-3'>
                <IconButton onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
                <p>Edit Profile</p>
              </div>
              <Button type="submit" variant="contained" color="primary">Save</Button>
            </div>
            <div className='h-60 mt-4'>
              <img
                src={auth.user?.cover || "https://plus.unsplash.com/premium_photo-1723874571151-052a8894a37d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=809"}
                alt="cover"
                className='w-full h-full object-cover rounded-t-md opacity-70'
              />
            </div>
            <div className='px-5 mt-4 flex justify-between '>
              <Avatar className='transform -translate-y-20' sx={{ width: ['10rem'], height: ['10rem'] }} src={auth.user?.image || "https://images.unsplash.com/photo-1516567727245-ad8c68f3ec93?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=449"} alt="profile" />
            </div>
            <div>

              <Input sx={{ width: [500], height: 40, marginTop: 2, border: '1px solid gray', borderRadius: 1 }} placeholder="First Name" name="firstName" value={formik.values.firstName} onChange={formik.handleChange}>
              </Input>
              <Input sx={{ width: [500], height: 40, marginTop: 2, border: '1px solid gray', borderRadius: 1 }} placeholder="Last Name" name="lastName" value={formik.values.lastName} onChange={formik.handleChange}>
              </Input>
            </div>
            <div className='h-60'>

            </div>

          </form>
        </Box>
      </Modal>
    </div>
  );
}
