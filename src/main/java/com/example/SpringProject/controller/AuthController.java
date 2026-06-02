package com.example.SpringProject.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.SpringProject.config.JwtProvider;
import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.userRepository;
import com.example.SpringProject.request.LoginRequest;
import com.example.SpringProject.response.AuthResponse;
import com.example.SpringProject.service.CustomeUserDetailsService;
import com.example.SpringProject.service.UserService;

@RestController
@RequestMapping("/auth")
public class AuthController {
	@Autowired
	private UserService userService;
	
	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private userRepository UserRepository;
	
	@Autowired
	private CustomeUserDetailsService customUserDetails;

	
//	/auth/signup
	@PostMapping("/signup")
	public AuthResponse createUser(@RequestBody user User) throws Exception {
        user isExist=UserRepository.findByEmail(User.getEmail());
        if(isExist!=null) {
        	throw new Exception ("email already in use ");
        }
		user newUser=new user();
		
        newUser.setEmail(User.getEmail());
        newUser.setFirstName(User.getFirstName());
        newUser.setLastName(User.getLastName());
        newUser.setPassword(passwordEncoder.encode(User.getPassword()));
        
        user savedUser=UserRepository.save(newUser);
        
        Authentication authentication =new UsernamePasswordAuthenticationToken(savedUser.getEmail(), savedUser.getPassword());
        
        String token=JwtProvider.generateToken(authentication);
        
        AuthResponse res=new AuthResponse(token,"Register Successfull");
        
        return res;
	}
	@PostMapping("/signin")
	public AuthResponse signin(@RequestBody LoginRequest loginRequest) {
		
		Authentication authentication = authenticate(loginRequest.getEmail(),loginRequest.getPassword());
		
		String token=JwtProvider.generateToken(authentication);
        
        AuthResponse res=new AuthResponse(token,"login Successfull");
        
        return res;
	}

	private Authentication authenticate(String email, String password) {
		UserDetails userDetails=customUserDetails.loadUserByUsername(email);
		
		if(userDetails==null) {
			throw new BadCredentialsException("invalid username");
		}
		
		if(!passwordEncoder.matches(password, userDetails.getPassword())) {
			throw new BadCredentialsException("wrong password");
		}
		return new UsernamePasswordAuthenticationToken( userDetails,
				null,
				userDetails.getAuthorities());
	}
	
}
