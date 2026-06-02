import { Avatar, Button, Card } from '@mui/material';
import React from 'react'
import {useEffect} from 'react'
// import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PostCard from '../Post/PostCard';
import UserReelCard from '../Reels/UserReelCard';
import { useSelector } from 'react-redux';
import ProfileModal from './ProfileModal';

const tabs = [
  { label: 'posts', value: 'Posts' },
  { label: 'reels', value: 'Reels' },
  { label: 'saved', value: 'Saved' },
  { label: 'repost', value: 'Repost' },
];
const posts = [1, 2, 3, 4];
const reels = [1, 2, 3];
const saved = [1, 2];
const reposts = [1, 2, 3, 4];



const Profile = () => {
 
  // const {auth} = useSelector(store => store);
  // const profileId = auth.user?.id;
  // const isMyProfile = auth.user?.id === profileId;

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // const {id}= useParams();

  const { auth } = useSelector(store => store);
  const { post } = useSelector(store => store)
  const [value, setValue] = React.useState('Posts');
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <div className='py-10 w-full flex flex-col items-center'>
      <div className='rounded-md w-[70%] border border-gray-400 shadow-md bg-white'>

        <div className='h-60'>
          <img
            src={auth.user?.cover || "https://plus.unsplash.com/premium_photo-1723874571151-052a8894a37d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=809"}
            alt="cover"
            className='w-full h-full object-cover rounded-t-md opacity-70'
          />
        </div>

        <div className='px-5 mt-4 flex justify-between '>
          <Avatar className='transform -translate-y-20' sx={{ width: ['10rem'], height: ['10rem'] }} src={auth.user?.image || "https://images.unsplash.com/photo-1516567727245-ad8c68f3ec93?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=449"} alt="profile" />
          {
            <Button
              variant="contained"
              sx={{
                marginTop: '1rem',
                height: '2rem',
                alignSelf: 'start',
                backgroundColor: '#1976d2', // normal state
                '&:hover': {
                  backgroundColor: '#115293', // hover state
                },
              }}
              onClick={handleOpen}
            >
              Edit Profile
            </Button>

          }
        </div>

        <div className='p-5'>
          <h1 className='text-3xl font-semibold px-5'>{auth.user?.firstName + " " + auth.user?.lastName}</h1>
          <p className='text-gray-600 px-5'>@{auth.user?.firstName.toLowerCase() + "_" + auth.user?.lastName.toLowerCase()}</p>
        </div>

        <div className='flex mx-5 gap-2 items-center py-1'>

          <span className='text-gray-600 font-semibold'>Posts: {auth.user?.savedPost?.length || 0}</span>
          <span className='text-gray-600 font-semibold'>Followers: {auth.user?.followers?.length || 0}</span>
          <span className='text-gray-600 font-semibold'>Following: {auth.user?.followings?.length || 0}</span>
        </div>

        <div className='px-5 ' >
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <section>
          <Box sx={{ width: '100%', borderBottom: 1, borderColor: 'divider', marginTop: '1rem' }}>

            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="wrapped label tabs example"
            >
              {tabs.map((tab) => (
                <Tab key={tab.label} value={tab.value} label={tab.label} />
              ))}
            </Tabs>
          </Box>
          
          <Card className='flex justify-center'>
            {value === 'Posts' ? <div className='space-y-5 w-[70%] my-10'>
              {(post.user.id===auth.id) && posts.map((post) => (
                <div key={post} className='border border-gray-300 rounded-md shadow-md'>
                  <PostCard item={ post } auth={ auth } key={post.id} />
                </div>
              ))}
            </div> : value === 'Reels' ? <div className='flex justify-center items-center h-60 flex-wrap my-10 gap-5'>
              {reels.map((reel) =>
                <UserReelCard key={reel} />
              )}
            </div> : value === 'Saved' ? <div className='space-y-5 w-[70%] my-10'>
              {saved.map((post) => (
                <div key={post} className='border border-gray-300 rounded-md shadow-md'>
                  <PostCard item={ post } auth={ auth } key={post.id} />
                </div>
              ))}
            </div> : <div className='space-y-5 w-[70%] my-10'>
              {reposts.map((post) => (
                <div key={post} className='border border-gray-300 rounded-md shadow-md'>
                  <PostCard item={ post } auth={ auth } key={post.id} />
                </div>
              ))}
            </div>}
          </Card>
        </section>
      </div>
      <section>
        <ProfileModal open={open} handleClose={handleClose} auth={auth} />
      </section>
    </div>
  )
}

export default Profile