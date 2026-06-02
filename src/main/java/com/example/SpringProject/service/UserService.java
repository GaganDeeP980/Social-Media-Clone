package com.example.SpringProject.service;

import java.util.List;

import com.example.SpringProject.exception.UserException;
import com.example.SpringProject.models.user;

public interface UserService {
	
	public user registerUser(user User);
	
	public user findUserById(Integer userId) throws UserException;
	
	public user findUserbyEmail(String email);
	
	public user followUser(Integer userId1,Integer userId2) throws UserException;
	
	public user updateUser(user User,Integer userId) throws UserException;
	
	public List<user>searchUser(String query);
	
	public user findUserByJwt(String jwt);
}
