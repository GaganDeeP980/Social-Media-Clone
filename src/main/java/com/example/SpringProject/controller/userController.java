package com.example.SpringProject.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.SpringProject.exception.UserException;
import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.userRepository;
import com.example.SpringProject.service.UserService;

@RestController
public class userController {
	
	@Autowired
	userRepository UserRepository;
	
	@Autowired
	UserService userService;
	
	
	@GetMapping("/api/users")
	public List<user> getUsers() {
		List<user> users=UserRepository.findAll();
		return users;
	}
	
	@GetMapping("/api/users/{userId}")
	public user getUsersById(@PathVariable("userId") Integer id) throws UserException {
		
		user User=userService.findUserById(id);
		return User;
	}
	
	
	@PutMapping("/api/users")
	public user updateUser(@RequestBody user User,@RequestHeader("Authorization")String jwt) throws UserException {
		
		user reqUser=userService.findUserByJwt(jwt);
		
		user updatedUser=userService.updateUser(User, reqUser.getId());
		
		return updatedUser;
	}
	
	@PutMapping("/api/users/follow/{userId2}")
	public user followUserHandler(@RequestHeader("Authorization")String jwt,@PathVariable Integer userId2) throws UserException {
		
		user reqUser=userService.findUserByJwt(jwt);
		user User=userService.followUser(reqUser.getId(), userId2);
		return User;
	}
	
	@GetMapping("/api/users/search")
	public List<user> searchUser(@RequestParam String query){
		List<user> users=userService.searchUser(query);
		return users;
		
	}
	
	@GetMapping("/api/users/profile")
	public user getUserFromToken(@RequestHeader("Authorization")String jwt) {
		
		user user=userService.findUserByJwt(jwt);
		user.setPassword(null);
		return user;
	}
}

