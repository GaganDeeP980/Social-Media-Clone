import React from 'react'
import { useSelector } from 'react-redux'

const ChatMessage = ({ message }) => {
  const { auth } = useSelector(store => store)
  const isReqUserMessage = auth.user?.id === message.user?.id
  return (
    <div className={`flex ${!isReqUserMessage ? "justify-start" : "justify-end"} m-2`} >
      <div className={`p-1 ${message.image ? "rounded-md" : "px-5 rounded-full"} bg-gray-900`}>
        {message.image ? <div>
          <img src={message.image}
            alt="" className='w-[15rem] h-[17rem] object-cover' />
        </div> : <div></div>}

        <p className={`text-white ${true ? "py-2" : "py-1"}`}> {message.content}</p>
      </div>
    </div>
  )
}

export default ChatMessage
