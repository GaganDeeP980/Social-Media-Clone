import { Avatar } from '@mui/material'
import React from 'react'

const StoryCircle = () => {
  return (
    <div>
      <div className='flex flex-col items-center mr-4 cursor-pointer'>

          <Avatar
          src='https://pbs.twimg.com/profile_images/1943966223680901120/lHEpCA5P_bigger.jpg' 
          >
          </Avatar>
          <p>Rishi...</p>
        </div>
    </div>
  )
}

export default StoryCircle
