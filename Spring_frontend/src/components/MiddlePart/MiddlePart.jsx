import { Avatar, Card } from '@mui/material'
import React, { useEffect } from 'react'
import { useState } from 'react';
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';
import StoryCircle from './StoryCircle';
import ImageIcon from '@mui/icons-material/Image';
import { IconButton } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import ArticleIcon from '@mui/icons-material/Article';
import PostCard from '../Post/PostCard';
import CreatePostModel from '../CreatePost/CreatePostModel';
import { useDispatch, useSelector } from 'react-redux';
import { getAllPostAction } from '../../Redux/Post/post.action';

// import { openCreatePostModal } from '../../redux/features/createPostModalSlice';

const Arr = [1]

const MiddlePart = () => {
  const dispatch=useDispatch()
  const {post}=useSelector(store=>store)
  const {auth}=useSelector(store=>store);
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    useEffect(() => {
      dispatch(getAllPostAction())
    }, 
  [post.newComment,dispatch])
    console.log("posts",post)

  return (
    <div className='px-20'>
      <section className='flex items-center p-5 rounded-b-md'>
        <div className='flex flex-col items-center mr-4 cursor-pointer'>

          <Avatar
          // src='https://cdn.pixabay.com/photo/2025/10/12/21/46/animal-9890745_1280.jpg' 
          >
            <AddCircleOutlinedIcon sx={{ fontSize: "3rem", backgroundColor: "gray" }} />
          </Avatar>
          <p className='text-sm mt-1'>Create Post</p>
        </div>
        {Arr.map((item) => <StoryCircle key={item} />)}
      </section>

      <Card className='p-5 mt-5'>
        <div className='flex justify-between'>
          <Avatar />
          <input onClick={handleOpen} readOnly className='outline-none w-[90%] bg-slate-200 rounded-full px-5 py-2 border border-gray-300' type="text" />
        </div>
        <div className='flex justify-center space-x-9 mt-5'>
          <div className='flex items-center cursor-pointer'>
            <IconButton color="primary" onClick={handleOpen}>
              <ImageIcon />
            </IconButton>
            <span>media</span>
          </div>
        

          <div className='flex items-center cursor-pointer'>
            <IconButton color="primary" onClick={handleOpen}>
              <VideocamIcon />
            </IconButton>
            <span>video</span>
          </div>
        
          <div className='flex items-center cursor-pointer'>
            <IconButton color="primary" onClick={handleOpen}>
              <ArticleIcon />
            </IconButton>
            <span>article</span>
          </div>
        </div>
      </Card>

      <div className='mt-5 space-y-5'>
        {post.posts.map((item) => (
          <PostCard item={item} auth={auth} key={item.id} />
        ))}
      </div>
      <CreatePostModel open={open} handleClose={handleClose} auth={auth} />
    </div>
  )
}

export default MiddlePart
