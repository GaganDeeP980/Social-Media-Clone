package com.example.SpringProject.request;

public class CreateChatRequest {

    private Integer userId;

    // no-args constructor
    public CreateChatRequest() {
    }

    // all-args constructor
    public CreateChatRequest(Integer userId) {
        this.userId = userId;
    }

    // getter
    public Integer getUserId() {
        return userId;
    }

    // setter
    public void setUserId(Integer userId) {
        this.userId = userId;
    }
}
