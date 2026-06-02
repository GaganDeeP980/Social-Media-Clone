package com.example.SpringProject.service;

import java.util.List;

import com.example.SpringProject.models.Story;
import com.example.SpringProject.models.user;

public interface StoryService {
	
	public Story createStory(Story story,user user);
	
	public List<Story> findStoryByUserId(Integer userId) throws Exception;
	
}
