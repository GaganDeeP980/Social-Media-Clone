package com.example.SpringProject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import com.example.SpringProject.models.Story;
import com.example.SpringProject.models.user;
import com.example.SpringProject.service.StoryService;
import com.example.SpringProject.service.UserService;

@RestController
public class StoryController {

	@Autowired
	private UserService userService;
	
	@Autowired
	private StoryService storyService;
	
	@PostMapping("/api/story")
	public Story createStory(@RequestBody Story story,@RequestHeader("Authorization") String jwt) {
		user user=userService.findUserByJwt(jwt);
		Story createdStory=storyService.createStory(story, user);
		return createdStory;
		
	}
	
	@GetMapping("/api/story/user/{userId}")
	public List<Story> createStory(@RequestHeader("Authorization") String jwt,@PathVariable Integer userId) throws Exception {
		user user=userService.findUserByJwt(jwt);
		List<Story> stories=storyService.findStoryByUserId(userId);
		return stories;
		
	}
}
