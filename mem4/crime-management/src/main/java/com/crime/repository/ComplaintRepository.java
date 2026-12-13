
package com.crime.repository;

import com.crime.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    long countByCrimeType(String crimeType);

    long countByLocation(String location);

    @Query("SELECT c.crimeType, COUNT(c) FROM Complaint c " +
           "WHERE c.crimeType IS NOT NULL AND c.crimeType <> '' " +
           "GROUP BY c.crimeType ORDER BY COUNT(c) DESC")
    List<Object[]> findCrimeTypeCounts();

    @Query("SELECT c.location, COUNT(c) FROM Complaint c " +
           "WHERE c.location IS NOT NULL AND c.location <> '' " +
           "GROUP BY c.location ORDER BY COUNT(c) DESC")
    List<Object[]> findLocationCrimeCounts();
}
