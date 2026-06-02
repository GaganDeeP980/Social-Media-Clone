import React from 'react'
import PopularUserCard from './PopularUserCard'
import SearchUser from '../SearchUser/SearchUser'
import { Card } from '@mui/material'

const popularUser=[1,2,3,4,5]

const HomeRight = () => {
  return (
    <Card className='m-4'>
      <SearchUser />
      <div className='flex justify-between py-5 items-center'>
        <p className='font-semibold opacity-70 p-2'>Suggestions for you</p>
        <p className='text-xs font-semibold opacity-95'>View All</p>

      </div>

      <div className='space-y-5'>
        {popularUser.map((user) => (
          <PopularUserCard key={user} />
        ))}
      </div>

    </Card>
  )
}

export default HomeRight
