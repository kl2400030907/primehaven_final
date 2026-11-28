
package com.primehaven.visit;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class VisitService {

    private final VisitRepository visitRepository;

    public VisitService(VisitRepository visitRepository) {
        this.visitRepository = visitRepository;
    }

    // Schedule a visit
    public Visit scheduleVisit(Visit visit) {
        visit.setVisitId(null);
        return visitRepository.save(visit);
    }

    // Get all visits
    public List<Visit> getAllVisits() {
        return visitRepository.findAll();
    }

    // Get visit by ID
    public Visit getVisitById(Long id) {
        return visitRepository.findById(id).orElse(null);
    }

    // Get visits by property
    public List<Visit> getVisitsByPropertyId(Long propertyId) {
        return visitRepository.findByPropertyId(propertyId);
    }

    // Get visits by user
    public List<Visit> getVisitsByUserId(Long userId) {
        return visitRepository.findByUserId(userId);
    }

    // Update visit
    public Visit updateVisit(Long id, Visit updatedVisit) {
        Visit existingVisit = visitRepository.findById(id).orElse(null);

        if (existingVisit == null) {
            return null;
        }

        existingVisit.setPropertyId(updatedVisit.getPropertyId());
        existingVisit.setVisitDate(updatedVisit.getVisitDate());

        return visitRepository.save(existingVisit);
    }

    // Cancel visit
    public boolean cancelVisit(Long id) {
        if (!visitRepository.existsById(id)) {
            return false;
        }

        visitRepository.deleteById(id);
        return true;
    }
}
