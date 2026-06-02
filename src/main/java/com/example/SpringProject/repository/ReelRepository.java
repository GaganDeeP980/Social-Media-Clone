package com.example.SpringProject.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.SpringProject.models.Reels;

public interface ReelRepository extends JpaRepository<Reels, Integer>{

	public List<Reels> findByUserId(Integer userId);
	
	
}
