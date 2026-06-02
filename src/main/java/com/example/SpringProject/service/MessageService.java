package com.example.SpringProject.service;

import java.util.List;

import com.example.SpringProject.models.Chat;
import com.example.SpringProject.models.Message;
import com.example.SpringProject.models.user;

public interface MessageService {

	public Message createMessage(user user,Integer chatId,Message req) throws Exception;
	
	public List<Message> findChatsMessages(Integer chatId) throws Exception;
	
}
