
package com.example.hospital;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

@SpringBootApplication
public class HospitalManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(
            HospitalManagementApplication.class, args);
    }

    @EventListener(ApplicationReadyEvent.class)
    public void openFrontend() {
        String frontendUrl = "http://localhost:8081/";

        System.out.println("Opening Hospital Management System: " + frontendUrl);

        try {
            if (System.getProperty("os.name").toLowerCase().contains("win")) {
                new ProcessBuilder(
                    "cmd", "/c", "start", "", frontendUrl
                ).start();
            }
        } catch (Exception e) {
            System.out.println("Unable to open frontend automatically");
        }
    }
}
