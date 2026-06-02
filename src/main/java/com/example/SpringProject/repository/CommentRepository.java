package com.example.SpringProject.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.SpringProject.models.Comment;

public interface CommentRepository extends JpaRepository<Comment, Integer>{

}
