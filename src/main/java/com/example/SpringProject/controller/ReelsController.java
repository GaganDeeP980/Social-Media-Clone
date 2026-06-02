package com.example.SpringProject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import com.example.SpringProject.models.Reels;
import com.example.SpringProject.models.user;
import com.example.SpringProject.service.ReelsService;
import com.example.SpringProject.service.UserService;

@RestController
public class ReelsController {
	
	@Autowired
	private ReelsService reelsService;
	
	@Autowired
	private UserService userService;
	
	@PostMapping("/api/reels")
	public Reels createReels(@RequestBody Reels reel,@RequestHeader("Authorization")String jwt) {
		
		user reqUser=userService.findUserByJwt(jwt);
		Reels createReels=reelsService.createReel(reel, reqUser);
		
		return createReels;	
	}
	
	@GetMapping("/api/reels")
	public List<Reels> createReels() {
	
		List<Reels> Reels=reelsService.findAllReels();
		
		return Reels;
	}
	
	@GetMapping("/api/reels/user/{userId}")
	public List<Reels> findUsersReels(@PathVariable Integer userId) throws Exception {
		
		List<Reels> Reels=reelsService.findUsersReel(userId);
		
		return Reels;	
	}
}
