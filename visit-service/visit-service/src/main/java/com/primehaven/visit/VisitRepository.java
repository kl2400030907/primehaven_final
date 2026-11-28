
package com.primehaven.visit;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VisitRepository extends JpaRepository<Visit, Long> {

    List<Visit> findByPropertyId(Long propertyId);

    List<Visit> findByUserId(Long userId);
}
