
package com.primehaven.inquiry;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.Map;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/inquiries")
public class InquiryController {

    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    // Create inquiry
    @PostMapping
    public ResponseEntity<Inquiry> createInquiry(
            @Valid @RequestBody Inquiry inquiry,
            @AuthenticationPrincipal Jwt jwt) {

        String userIdClaim = jwt.getClaimAsString("userId");

        if (userIdClaim == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Long userId = Long.valueOf(userIdClaim);

        inquiry.setUserId(userId);

        Inquiry savedInquiry = inquiryService.createInquiry(inquiry);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedInquiry);
    }

    // Get all inquiries
    @GetMapping
    public ResponseEntity<List<Inquiry>> getAllInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    // Get inquiry by ID
    @GetMapping("/{id}")
    public ResponseEntity<Inquiry> getInquiryById(
            @PathVariable Long id) {

        Inquiry inquiry = inquiryService.getInquiryById(id);

        if (inquiry == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(inquiry);
    }

    // Get inquiries by property ID
    @GetMapping("/property/{propertyId}")
    public ResponseEntity<List<Inquiry>> getInquiriesByPropertyId(
            @PathVariable Long propertyId) {

        return ResponseEntity.ok(
                inquiryService.getInquiriesByPropertyId(propertyId));
    }

    // Get inquiries by user ID
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Inquiry>> getInquiriesByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                inquiryService.getInquiriesByUserId(userId));
    }

    // Get inquiries by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Inquiry>> getInquiriesByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                inquiryService.getInquiriesByStatus(status));
    }

    // Update inquiry
    @PutMapping("/{id}")
    public ResponseEntity<Inquiry> updateInquiry(
            @PathVariable Long id,
            @Valid @RequestBody Inquiry inquiry) {

        Inquiry updatedInquiry =
                inquiryService.updateInquiry(id, inquiry);

        if (updatedInquiry == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedInquiry);
    }

    // Delete inquiry
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteInquiry(
            @PathVariable Long id) {

        boolean deleted = inquiryService.deleteInquiry(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok("Inquiry deleted successfully");
    }
 // Schedule visit through Visit Service using OpenFeign
    @PostMapping("/{id}/schedule-visit")
    public ResponseEntity<?> scheduleVisit(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            @AuthenticationPrincipal Jwt jwt) {

        if (jwt == null || jwt.getClaimAsString("userId") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid authentication");
        }

        try {
            Long userId = Long.valueOf(jwt.getClaimAsString("userId"));

            String date = request.get("visitDate");

            if (date == null || date.isBlank()) {
                return ResponseEntity.badRequest()
                        .body("visitDate is required");
            }

            LocalDateTime visitDate = LocalDateTime.parse(date);

            Map<String, Object> result =
                    inquiryService.scheduleVisit(id, userId, visitDate);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(result);

        } catch (DateTimeParseException e) {
            return ResponseEntity.badRequest()
                    .body("Invalid date format. Use yyyy-MM-ddTHH:mm:ss");

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }
}
