package com.example.SpringProject.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.SpringProject.models.Post;
import com.example.SpringProject.models.user;
import com.example.SpringProject.repository.PostRepository;
import com.example.SpringProject.repository.userRepository;

@Service
public class PostServiceImplementation implements PostService {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserService userService;

    @Autowired
    private userRepository UserRepository;

    @Override
    @Transactional
    public Post createNewPost(Post post, Integer userId) throws Exception {
        user User = userService.findUserById(userId);

        Post newPost = new Post();
        newPost.setCaption(post.getCaption());
        newPost.setImage(post.getImage());
        newPost.setVideo(post.getVideo());
        newPost.setCreatedAt(LocalDateTime.now());
        newPost.setUser(User);

        return postRepository.save(newPost);
    }

    @Override
    @Transactional
    public String deletePost(Integer postId, Integer userId) throws Exception {
        Post post = findPostById(postId);
        user User = userService.findUserById(userId);

        if (!post.getUser().getId().equals(User.getId())) {
            throw new Exception("Access Denied for other user's Post");
        }

        postRepository.delete(post);
        return "Post deleted successfully";
    }

    @Override
    public List<Post> findPostByUserId(Integer userId) {
        return postRepository.findPostByUserId(userId);
    }

    @Override
    public Post findPostById(Integer postId) throws Exception {
        Optional<Post> opt = postRepository.findById(postId);
        if (opt.isEmpty()) {
            throw new Exception("Post not found by Id " + postId);
        }
        return opt.get();
    }

    @Override
    public List<Post> findAllPost() {
        return postRepository.findAll();
    }

    @Override
    @Transactional
    public Post savedPost(Integer postId, Integer userId) throws Exception {
        Post post = findPostById(postId);

        user User = UserRepository.findById(userId)
                .orElseThrow(() -> new Exception("User not found"));

        if (User.getSavedPost().contains(post)) {
            User.getSavedPost().remove(post);
        } else {
            User.getSavedPost().add(post);
        }

        UserRepository.save(User);
        return post;
    }

    @Override
    @Transactional
    public Post likePost(Integer postId, Integer userId) throws Exception {
        Post post = findPostById(postId);

        user User = UserRepository.findById(userId)
                .orElseThrow(() -> new Exception("User not found"));

        if (post.getLiked().contains(User)) {
            post.getLiked().remove(User);
        } else {
            post.getLiked().add(User);
        }

        return postRepository.save(post);
    }
}
