package com.example.SpringProject.models;

import java.util.Objects;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class Reels {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer id;

    private String title;

    private String video;

    @ManyToOne
    private user user;

    // no-args constructor
    public Reels() {
    }

    // all-args constructor
    public Reels(Integer id, String title, String video, user user) {
        this.id = id;
        this.title = title;
        this.video = video;
        this.user = user;
    }

    // getters and setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getVideo() {
        return video;
    }

    public void setVideo(String video) {
        this.video = video;
    }

    public user getUser() {
        return user;
    }

    public void setUser(user user) {
        this.user = user;
    }

    // equals & hashCode (JPA-safe)
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Reels)) return false;
        Reels reels = (Reels) o;
        return Objects.equals(id, reels.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }

    // toString (no relations)
    @Override
    public String toString() {
        return "Reels{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", video='" + video + '\'' +
                '}';
    }
}
