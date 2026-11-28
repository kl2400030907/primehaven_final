package com.primehaven.auth.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/test/protected")
    public String protectedEndpoint() {
        return "JWT Authentication Successful! Welcome to PrimeHaven.";
    }

    @GetMapping("/test/client")
    public String clientEndpoint() {
        return "CLIENT authorization successful!";
    }

    @GetMapping("/test/agent")
    public String agentEndpoint() {
        return "AGENT authorization successful!";
    }

    @GetMapping("/test/admin")
    public String adminEndpoint() {
        return "ADMIN authorization successful!";
    }
}