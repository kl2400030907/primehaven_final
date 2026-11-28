
package com.primehaven.visit;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/visits")
public class VisitController {

    private final VisitService visitService;

    public VisitController(VisitService visitService) {
        this.visitService = visitService;
    }

    // Schedule a visit
    @PostMapping
    public ResponseEntity<Visit> scheduleVisit(
            @Valid @RequestBody Visit visit,
            @AuthenticationPrincipal Jwt jwt) {

        String userIdClaim = jwt.getClaimAsString("userId");

        Long userId = Long.valueOf(userIdClaim);

        visit.setUserId(userId);

        Visit savedVisit = visitService.scheduleVisit(visit);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedVisit);
    }

    // Get all visits
    @GetMapping
    public ResponseEntity<List<Visit>> getAllVisits() {
        return ResponseEntity.ok(visitService.getAllVisits());
    }

    // Get visit by ID
    @GetMapping("/{id}")
    public ResponseEntity<Visit> getVisitById(
            @PathVariable Long id) {

        Visit visit = visitService.getVisitById(id);

        if (visit == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(visit);
    }

    // Get visits by property
    @GetMapping("/property/{propertyId}")
    public ResponseEntity<List<Visit>> getVisitsByPropertyId(
            @PathVariable Long propertyId) {

        return ResponseEntity.ok(
                visitService.getVisitsByPropertyId(propertyId));
    }

    // Get visits by user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Visit>> getVisitsByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                visitService.getVisitsByUserId(userId));
    }

    // Update visit
    @PutMapping("/{id}")
    public ResponseEntity<Visit> updateVisit(
            @PathVariable Long id,
            @Valid @RequestBody Visit visit) {

        Visit updated = visitService.updateVisit(id, visit);

        if (updated == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updated);
    }

    // Cancel visit
    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelVisit(
            @PathVariable Long id) {

        boolean deleted = visitService.cancelVisit(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok("Visit cancelled successfully");
    }
}
