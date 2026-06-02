package com.example.SpringProject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.SpringProject.models.Reels;
import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.ReelRepository;


@Service
public class ReelsServiceImplementation implements ReelsService{

	@Autowired
	private ReelRepository reelRepository;
	
	@Autowired
	private UserService userService;
	
	@Override
	public Reels createReel(Reels reel, user user) {
		Reels createReel=new Reels();
		
		createReel.setTitle(reel.getTitle());
		createReel.setUser(user);
		createReel.setVideo(reel.getVideo());
		return reelRepository.save(createReel);
	}

	@Override
	public List<Reels> findAllReels() {
		return reelRepository.findAll();
	}

	@Override
	public List<Reels> findUsersReel(Integer userId) throws Exception {
		
		userService.findUserById(userId);
		return reelRepository.findByUserId(userId);
	}

}
