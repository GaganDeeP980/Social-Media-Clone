import React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { Avatar, Backdrop, CircularProgress, TextField } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import VideocamIcon from '@mui/icons-material/Videocam';
import { Button } from '@mui/material';
import { useFormik } from 'formik';
import { useState } from 'react';
import { uploadToCloudinary } from '../../utils/uploadToCloudinary';
import { useDispatch } from 'react-redux';
import { createCommentAction, createPostAction } from '../../Redux/Post/post.action';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: "0.6rem"
};

const CreatePostModel = ({ open, handleClose, auth }) => {

const [selectedImage, setselectedImage] = useState()
const [selectedVideo, setselectedVideo] = useState()
const [isLoading, setIsLoading] = useState(false);
const dispatch = useDispatch()

const handleSelectImage = async (event) => {
  setIsLoading(true);
  const imageUrl = await uploadToCloudinary(event.target.files[0], "image");
  setselectedImage(imageUrl);
  setIsLoading(false);
  formik.setFieldValue("image", imageUrl);
  console.log(imageUrl);
}

const handleSelectVideo = async (event) => {
  setIsLoading(true);
  const videoUrl = await uploadToCloudinary(event.target.files[0], "video");
  setselectedVideo(videoUrl);
  setIsLoading(false);
  formik.setFieldValue("video", videoUrl);
  console.log(videoUrl);
}

  const formik = useFormik({
    initialValues: {
      caption: "",
      image: "",
      video: ""
    },
    onSubmit: (values) => {
      console.log("formik values", values);
      dispatch(createPostAction(values))
      handleClose()
    }
  });



  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <form onSubmit={formik.handleSubmit}>

          <div className='flex items-center space-x-4 mb-4'>
            <div onClick={handleClose} className='cursor-pointer'><CloseIcon /></div>
            <div><Avatar src={auth?.user?.image} /></div>
          </div>
          <TextField
            name='caption'
            placeholder="What's on your mind?"
            multiline
            rows={4}
            fullWidth
            variant="outlined"
            onChange={formik.handleChange}
            value={formik.values.caption}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '0.4rem',
              },
            }}
          />
          <div className='flex justify-center space-x-9 mt-5'>
            <div className='flex items-center cursor-pointer'>

              <input type="file" accept='image/*' style={{ display: "none" }} onChange={handleSelectImage} id='image-input' />
              <label htmlFor='image-input'>
                <IconButton color="primary" component="span">
                  <ImageIcon />
                </IconButton>
              </label>
              <span>image</span>

            </div>


            <div className='flex items-center cursor-pointer'>

              <input type="file" accept='video/*' style={{ display: "none" }} onChange={handleSelectVideo} id='video-input' />
              <label htmlFor='video-input'>
                <IconButton color="primary" component="span">
                  <VideocamIcon />
                </IconButton>
              </label>
              <span>video</span>
            </div>

            {selectedImage && <div className=''>
              <img className='h-[10rem]' src={selectedImage} alt="" />
            </div>}
            {selectedVideo && <div>
              <video className='h-[10rem]' src={selectedVideo} alt="" />
            </div>}
          </div>
          <Button type='submit' variant="contained" sx={{ marginTop: 3, width: '100%' }}>
            Post
          </Button>
        </form>
        <Backdrop
          sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
          open={isLoading}
          onClick={handleClose}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      </Box>
    </Modal>
  )
}

export default CreatePostModel
