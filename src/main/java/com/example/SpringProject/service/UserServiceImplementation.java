package com.example.SpringProject.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.SpringProject.config.JwtProvider;
import com.example.SpringProject.exception.UserException;
import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.userRepository;

@Service
public class UserServiceImplementation implements UserService {

    @Autowired
    private userRepository UserRepository;

    @Override
    @Transactional
    public user registerUser(user User) {
        user newUser=new user();
        newUser.setEmail(User.getEmail());
        newUser.setFirstName(User.getFirstName());
        newUser.setLastName(User.getLastName());
        newUser.setPassword(User.getPassword());
        newUser.setId(User.getId());
        newUser.setCover(User.getCover());
        newUser.setImage(User.getImage());
        return UserRepository.save(newUser);
    }

    @Override
    public user findUserById(Integer userId) throws UserException {
        Optional<user> UserOpt = UserRepository.findById(userId);
        if (UserOpt.isPresent()) {
            return UserOpt.get();
        }
        throw new UserException("User not exist with id " + userId);
    }

    @Override
    public user findUserbyEmail(String email) {
        return UserRepository.findByEmail(email);
    }

    @Override
    @Transactional
    public user followUser(Integer userId1, Integer userId2) throws UserException {
        user user1 = findUserById(userId1);
        user user2 = findUserById(userId2);

        if (!user2.getFollowers().contains(user1.getId())) {
            user2.getFollowers().add(user1.getId());
        }
        if (!user1.getFollowings().contains(user2.getId())) {
            user1.getFollowings().add(user2.getId());
        }

        UserRepository.save(user1);
        UserRepository.save(user2);

        return user1;
    }

    @Override
    @Transactional
    public user updateUser(user User, Integer userId) throws UserException {
        user existingUser = findUserById(userId);
        
        if (User.getFirstName() != null) existingUser.setFirstName(User.getFirstName());
        if (User.getLastName() != null) existingUser.setLastName(User.getLastName());
        if (User.getEmail() != null) existingUser.setEmail(User.getEmail());
        if (User.getGender() != null) existingUser.setGender(User.getGender());
        if (User.getFollowers() != null) existingUser.setFollowers(User.getFollowers());
        if (User.getFollowings() != null) existingUser.setFollowings(User.getFollowings());
        if (User.getPassword() != null) existingUser.setPassword(User.getPassword());
        if (User.getCover()!= null) existingUser.setCover(User.getCover());
        if (User.getImage()!= null) existingUser.setImage(User.getImage());
        
        return UserRepository.save(existingUser);
    }

    @Override
    public List<user> searchUser(String query) {
        return UserRepository.searchUser(query);
    }

	@Override
	public user findUserByJwt(String jwt) {
		
		String email=JwtProvider.getEmailFromJwtToken(jwt);
		
		user user=UserRepository.findByEmail(email);
		
		return user;
		
	}
}
