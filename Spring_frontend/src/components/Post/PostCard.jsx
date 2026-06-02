import { Avatar, Card, CardActions, CardContent, CardHeader, CardMedia, Divider, IconButton, Typography } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import BookMarkIcon from '@mui/icons-material/Bookmark';
import React, { useState } from 'react'
import { createCommentAction, likePostAction } from '../../Redux/Post/post.action';
import { useDispatch } from 'react-redux';
import { isLikedByReqUser } from '../../utils/isLikedByReqUser';

const PostCard = ({ item, auth }) => {

  const [showComment, setshowComment] = useState(false)
  const dispatch = useDispatch()
  const handleCreateComment = (content) => {
    const reqData = {
      postId: item.id,
      data: {
        content
      }
    }
    dispatch(createCommentAction(reqData))
  }

  const handleLikePost = () => {
    dispatch(likePostAction(item.id))
  }

  console.log("is like", isLikedByReqUser(auth.user.id, item))


  return (
    <Card className=''>

      <CardHeader
        avatar={
          <Avatar aria-label="">
            <img src={item.user.image} alt="" />
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={item.user?.firstName + " " + item.user?.lastName}
        subheader={"@" + item.posts?.user?.firstName.toLowerCase() + "_" + item.user?.lastName.toLowerCase()}
      />
      <CardMedia
        component="img"
        height="194"
        image={item.image}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {item.caption}
        </Typography>
      </CardContent>

      <CardActions className='flex justify-between' disableSpacing>
        <div>
          <IconButton onClick={handleLikePost} aria-label="add to favorites">
            {isLikedByReqUser(auth.user.id, item) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <IconButton aria-label="share">
            <ShareIcon />
          </IconButton>
          <IconButton onClick={() => setshowComment(!showComment)} aria-label="comment">
            <ChatBubbleIcon />
          </IconButton>
        </div>
        <div>
          <IconButton aria-label="">
            <BookMarkIcon />
          </IconButton>
        </div>
      </CardActions>

      {showComment && <section>

        <div className='flex items-center space-x-5 mx-3 my-5'>
          <Avatar>
            {auth.user.image && <img src={auth.user.image} alt="" />}

          </Avatar>
          <input onKeyPress={(e) => {
            if (e.key == "Enter") {
              handleCreateComment(e.target.value)
            }
          }} className='w-full outline-none bg-transparent border border-gray-800 rounded-full px-5 py-2'
            placeholder='Comment here' type="text" />
        </div>

        <Divider />
        <div className='flex flex-col overflow-y-scroll'>
          {item.comments.map((comment) => <div key={comment.id} className="flex flex-col pb-2">

            <div className="flex items-center space-x-5">
              <Avatar sx={{ height: "2rem", width: "2rem", fontSize: "8rem" }}>
                {comment.user?.image && (
                  <img
                    src={comment.user.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
              </Avatar>
              <p>
                {"@"+comment.user?.firstName.toLowerCase() + "_" + comment.user?.lastName.toLowerCase()}
              </p>
            </div>
            <div className="flex items-center px-14 space-x-5">
                {comment.content}
            </div>
                <Divider />

          </div>)}
        </div>

      </section>}

    </Card>
  )
}

export default PostCard
