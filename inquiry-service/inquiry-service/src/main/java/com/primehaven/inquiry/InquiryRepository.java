
package com.primehaven.inquiry;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InquiryRepository
        extends JpaRepository<Inquiry, Long> {

    List<Inquiry> findByPropertyId(Long propertyId);

    List<Inquiry> findByUserId(Long userId);

    List<Inquiry> findByStatus(String status);
}
