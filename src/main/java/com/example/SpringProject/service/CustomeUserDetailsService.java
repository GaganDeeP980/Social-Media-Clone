package com.example.SpringProject.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.userRepository;

@Service
public class CustomeUserDetailsService implements UserDetailsService {
	@Autowired
	private userRepository UserRepository;
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		
		user user=UserRepository.findByEmail(username);
		
		if(user==null) {
			throw new UsernameNotFoundException("user not found with email "+username);
		}
		
		List<GrantedAuthority> authorities=new ArrayList<>();

		return new User(user.getEmail(),user.getPassword(),authorities);
	}
	
}
