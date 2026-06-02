import React, { useEffect, useState } from "react";
import { Avatar, Backdrop, Button, CircularProgress, Divider } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import AddCallIcon from '@mui/icons-material/AddCall';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import SearchUser from "../SearchUser/SearchUser";
import UserChatCard from "./UserChatCard";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { createMessage, getAllChats } from "../../Redux/Message/message.action";
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import { uploadToCloudinary } from "../../utils/uploadToCloudinary";

const Messages = () => {
  const dispatch = useDispatch()
  const { message, auth } = useSelector(store => store)

  const [currentChat, setcurrentChat] = useState()
  const [messages, setMessages] = useState([])
  const [selectedImage, setselectedImage] = useState()
  const [loading, setloading] = useState(false)

  useEffect(() => {
    dispatch(getAllChats());
  }, [])

  const handleCreateMessage = (value) => {
    const message = {
      chatId: currentChat?.id,
      content: value,
      image: selectedImage
    }
    dispatch(createMessage(message));
    setselectedImage(null);
  }

  useEffect(() => {
    setMessages([...messages, message.message]);
  }, [message.message])


  const handleImageSelect = async (e) => {
    setloading(true);
    const imgUrl = await uploadToCloudinary(e.target.files[0], "image");
    setselectedImage(imgUrl);
    setloading(false);
  }

  console.log("chats:", message.chats)

  return (
    <div className="h-screen flex flex-row">

      {/* LEFT SIDEBAR */}
      <div className="w-[300px] border-r overflow-y-scroll hidescroll p-4">
        <div className="flex items-center space-x-3 mb-4">
          <WestIcon />
          <h1 className="text-xl font-bold">Home</h1>
        </div>

        <div className="mb-4">

          <SearchUser />

        </div>

        <div className="space-y-2">
          <div className="p-3 bg-gray-100 rounded">

            {message?.chats?.map((item) => {
              return (
                <div key={item.id} onClick={() => { setcurrentChat(item); setMessages(item.messages); }}>
                  <UserChatCard chat={item} />
                </div>
              )
            })}

          </div>
        </div>
      </div>

      {/* RIGHT MAIN AREA */}
      {currentChat ? <div className="flex-1 flex flex-col">

        {/* Sticky Header */}
        <div className="flex justify-between items-center p-4 bg-white sticky top-0 z-10 shadow-sm">
          <div className="flex items-center space-x-3">
            <Avatar />
            <p className="text-lg font-semibold">{auth.user?.id === currentChat.users[1].id ? currentChat.users[0].firstName + " " + currentChat.users[0].lastName : currentChat.users[1].firstName + " " + currentChat.users[1].lastName}</p>
          </div>
          <div className="flex gap-4">
            <AddCallIcon />
            <VideoCallIcon />
          </div>
        </div>

        <Divider />

        {/* Scrollable Middle Chat Area */}
        <div className="flex-1 flex flex-col justify-between overflow-y-auto p-6 hidescroll">
          {messages.map((item) => <ChatMessage message={item} />)}
          {/* Sticky Input Section with Image Icon */}

          {selectedImage && <img className="w-[5rem] h-[5rem] object-cover px-2" src={selectedImage} alt="" />}
          <div className="p-4 sticky bottom-0 bg-white flex items-center space-x-3">

            {/* 🔥 Image Upload Icon */}
            <input
              type="file"
              id="imageInput"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageSelect(e)}
            />
            {/* Button to open file dialog */}
            <button
              onClick={() => document.getElementById("imageInput").click()}
              className="cursor-pointer text-gray-600 hover:text-black"
            >
              <AddPhotoAlternateIcon />
            </button>

            <input
              type="text"
              placeholder="Type a message..."
              className="msg flex-1 px-4 py-2 border rounded-full outline-none"
              onKeyPress={(e) => {
                if (e.key === "Enter" && e.target.value) {
                  handleCreateMessage(e.target.value)
                }
              }}
            />

            <Button
              variant="contained"
              onClick={() => { handleCreateMessage(document.querySelector('input.msg').value) }}
              sx={{
                backgroundColor: "#3B82F6",
                borderRadius: "9999px",
                px: 3,
                py: 1.2,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#1E40AF",
                },
              }}
            >
              Send
            </Button>
          </div>
        </div>
      </div > : <div className="h-full w-full text-xl font-semibold space-y-5 flex-1 flex flex-col justify-center items-center">
        <p className="flex justify-center items-center">No Chat Selected</p>
        <ChatBubbleIcon sx={{ fontSize: 80 }} />
      </div>
      }
      <Backdrop
        sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
        open={loading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </div>

  );
};


export default Messages;
