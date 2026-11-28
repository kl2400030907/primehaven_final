
package com.primehaven.inquiry;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import org.springframework.stereotype.Service;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;
    private final PropertyClient propertyClient;
    private final VisitClient visitClient;

    public InquiryService(
            InquiryRepository inquiryRepository,
            PropertyClient propertyClient,
            VisitClient visitClient) {

        this.inquiryRepository = inquiryRepository;
        this.propertyClient = propertyClient;
        this.visitClient = visitClient;
    }

    // Create inquiry after verifying property
    public Inquiry createInquiry(Inquiry inquiry) {

        Map<String, Object> property =
                propertyClient.getPropertyById(inquiry.getPropertyId());

        if (property == null || property.isEmpty()) {
            throw new IllegalArgumentException("Property not found");
        }

        inquiry.setInquiryId(null);
        inquiry.setStatus("PENDING");
        inquiry.setCreatedAt(LocalDateTime.now());

        return inquiryRepository.save(inquiry);
    }

    // Get all inquiries
    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAll();
    }

    // Get inquiry by ID
    public Inquiry getInquiryById(Long id) {
        return inquiryRepository.findById(id).orElse(null);
    }

    // Get inquiries by property ID
    public List<Inquiry> getInquiriesByPropertyId(Long propertyId) {
        return inquiryRepository.findByPropertyId(propertyId);
    }

    // Get inquiries by user ID
    public List<Inquiry> getInquiriesByUserId(Long userId) {
        return inquiryRepository.findByUserId(userId);
    }

    // Get inquiries by status
    public List<Inquiry> getInquiriesByStatus(String status) {
        return inquiryRepository.findByStatus(status);
    }

    // Update inquiry
    public Inquiry updateInquiry(Long id, Inquiry updatedInquiry) {

        Inquiry existingInquiry =
                inquiryRepository.findById(id).orElse(null);

        if (existingInquiry == null) {
            return null;
        }

        existingInquiry.setMessage(updatedInquiry.getMessage());
        existingInquiry.setStatus(updatedInquiry.getStatus());

        return inquiryRepository.save(existingInquiry);
    }

    // Delete inquiry
    public boolean deleteInquiry(Long id) {

        if (!inquiryRepository.existsById(id)) {
            return false;
        }

        inquiryRepository.deleteById(id);
        return true;
    }

    // Schedule visit through Visit Service using OpenFeign
    public Map<String, Object> scheduleVisit(
            Long inquiryId,
            Long userId,
            LocalDateTime visitDate) {

        Inquiry inquiry = inquiryRepository
                .findById(inquiryId)
                .orElse(null);

        if (inquiry == null) {
            throw new IllegalArgumentException("Inquiry not found");
        }

        if (!Objects.equals(inquiry.getUserId(), userId)) {
            throw new IllegalArgumentException(
                    "You cannot schedule a visit for this inquiry");
        }

        Map<String, Object> visitRequest = new HashMap<>();

        visitRequest.put("propertyId", inquiry.getPropertyId());
        visitRequest.put("visitDate", visitDate.toString());

        return visitClient.createVisit(visitRequest);
    }
}
