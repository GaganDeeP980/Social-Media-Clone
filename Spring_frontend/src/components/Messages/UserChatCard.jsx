import { Avatar, Card, CardHeader } from '@mui/material'
import React from 'react'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useSelector } from 'react-redux';

const UserChatCard = ({chat}) => {
  const {message,auth}=useSelector(store=>store)
  return (
    <Card sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mb:1,cursor:'pointer'}}>
        <CardHeader avatar={<Avatar/>} 
        title={auth.user.id===chat.users[1].id ? chat.users[0].firstName + " " + chat.users[0].lastName : chat.users[1].firstName + " " + chat.users[1].lastName}
        subheader={'@' + chat.users[0].firstName.toLowerCase() + "_" + chat.users[0].lastName.toLowerCase()}
        />
        <MoreHorizIcon/>
    </Card>
  )
}

export default UserChatCard
