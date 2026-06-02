import React from 'react'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import CardHeader from '@mui/material/CardHeader'
import { red } from '@mui/material/colors'
import { Button } from '@mui/material'

const PopularUserCard = () => {
  return (
    <div>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
            R
          </Avatar>
        }
        action={
          <Button variant="outlined" size='small'>
            follow
          </Button>
        }
        title="Shrimp and Chorizo Paella"
        subheader="September 14, 2016"
      />
    </div>
  )
}

export default PopularUserCard
