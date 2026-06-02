package com.example.SpringProject.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.SpringProject.models.Story;
import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.StoryRepository;

@Service
public class StoryServiceImplementation implements StoryService{

	@Autowired
	StoryRepository storyRepository;
	
	@Autowired
	private UserService userService;
	
	@Override
	public Story createStory(Story story, user user) {
		
		Story createdStory=new Story();
		createdStory.setCaption(story.getCaption());
		createdStory.setImage(story.getImage());
		createdStory.setUser(user);
		createdStory.setTimeStamp(LocalDateTime.now());
		return storyRepository.save(createdStory);
	}

	@Override
	public List<Story> findStoryByUserId(Integer userId) throws Exception {
		
		user user=userService.findUserById(userId);
		
		return storyRepository.findByUserId(userId);
	}

}
