import React from 'react'
import { navigationMenu } from './SidebarNavigation'
import { Avatar, Button, Divider, Menu, MenuItem } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';


const Sidebar = () => {
  const navigate = useNavigate();
  const { auth } = useSelector(store => store);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleNavigate = (item) => {
    if(item.name==="Profile"){
      navigate(`/profile/${auth.user.id}`);
    }
    if(item.name==="Home"){
      navigate(`/`);
    }
    if(item.name==="Messages"){
      navigate(`/messages`)
    }
  }
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className='h-screen m-2 flex flex-col justify-between py-5 border border-gray-300 shadow-black shadow-md bg-white'>
      <div className='space-y-8 pl-5'>
        <div>
          <span className='logo font-bold text-xl'>AraHero social</span>

        </div>
        <div className='space-y-8'>
          {navigationMenu.map((item) => <div onClick={()=>handleNavigate(item)} className='flex space-x-3 items-center cursor-pointer' key={item.name}> {item.icon} <p className='text-xl'>{item.name}</p> </div>)}
        </div>
      </div>
      <Divider />
      <div className='pl-5 flex items-center justify-between'>
        <div className='flex items-center space-x-3'>
          <Avatar src='' />
          <div>
            <p className='font-bold'>{auth.user?.firstName+" "+auth.user?.lastName}</p>
            <p className='text-sm text-gray-500 opacity-70'>@{auth.user?.firstName.toLowerCase()+"_"+auth.user?.lastName.toLowerCase()}</p>
          </div>
          <Button
            id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
          >
            <MoreVertIcon />
          </Button>
          <Menu

            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            slotProps={{
              list: {
                'aria-labelledby': 'basic-button',
              },
            }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>My account</MenuItem>
            <MenuItem onClick={handleClose}>Logout</MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
