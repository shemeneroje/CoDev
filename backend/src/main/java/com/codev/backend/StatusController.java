package com.codev.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class StatusController {

    @GetMapping("/api/status")
    public String getStatus() {
        return "CoDev backend is running successfully!";
    }
}

