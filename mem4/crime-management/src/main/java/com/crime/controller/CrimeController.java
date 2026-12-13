package com.crime.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CrimeController {

    @GetMapping("/welcome")
    public String welcome() {
        return "Welcome to Intelligent Crime Analysis System!";
    }
}