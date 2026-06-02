package com.example.SpringProject.service;

import java.util.List;

import com.example.SpringProject.models.Reels;
import com.example.SpringProject.models.user;

public interface ReelsService {
	
	public Reels createReel(Reels reel,user user);
	
	public List<Reels> findAllReels();
	
	public List<Reels> findUsersReel(Integer userId) throws Exception;
}
