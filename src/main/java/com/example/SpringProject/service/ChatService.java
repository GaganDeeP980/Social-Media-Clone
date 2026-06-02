package com.example.SpringProject.service;

import java.util.List;

import com.example.SpringProject.models.Chat;
import com.example.SpringProject.models.user;

public interface ChatService {
	
	public Chat createChat(user reqUser,user user2);
	
	public Chat findChatById(Integer chatId) throws Exception;
	
	public List<Chat> findUsersChat(Integer userId);
}
