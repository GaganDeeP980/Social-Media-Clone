import { Avatar, Card, CardHeader } from '@mui/material'
import { useState } from 'react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { searchUser } from '../../Redux/Auth/auth.action'
import { createChat } from '../../Redux/Message/message.action'

const SearchUser = () => {
  const [UserName, setUserName] = useState(null)
  const dispatch=useDispatch()
  const {message,auth}=useSelector(store=>store)

  const handleSearchUser=(e)=>{
    setUserName(e.target.value)
    dispatch(searchUser(UserName))
  }

  const handleClick=(id)=>{
    dispatch(createChat({userId:id}))
  }

  return (
    <div>
      <input className='rounded-full border border-gray-700 px-4 py-2 w-[100%]' onChange={handleSearchUser} placeholder='Search here' type="text" />
      {UserName && (
        auth.searchUser.map((item)=><Card key={item.id}>
  <CardHeader
    sx={{
      position: "absolute",
      backgroundColor: "gray",
      color: "white",
      zIndex: 20,
      width: "20%",
    }}
    onClick={() => {
      handleClick(item.id);
      setUserName("");
    }}
    avatar={<Avatar src={item.image?item.image:null} />}
    title={item.firstName + " " + item.lastName}
    titleTypographyProps={{ sx: { color: "white" } }}
    subheader={"@" + item.firstName.toLowerCase() + "_" + item.lastName.toLowerCase()}
    subheaderTypographyProps={{ sx: { color: "white" } }}
  />
</Card>
)
      )}


    </div>
  )
}

export default SearchUser
