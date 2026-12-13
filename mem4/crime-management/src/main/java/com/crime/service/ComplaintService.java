
package com.crime.service;

import com.crime.model.Complaint;
import com.crime.repository.ComplaintRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public ComplaintService(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    public Complaint saveComplaint(Complaint complaint) {
        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id).orElse(null);
    }

    public void deleteComplaint(Long id) {
        complaintRepository.deleteById(id);
    }

    public long countByCrimeType(String crimeType) {
        return complaintRepository.countByCrimeType(crimeType);
    }

    public long getTotalComplaints() {
        return complaintRepository.count();
    }

    public long countByLocation(String location) {
        return complaintRepository.countByLocation(location);
    }

    public String getMostReportedCrimeType() {
        List<Object[]> results = complaintRepository.findCrimeTypeCounts();

        if (results.isEmpty()) {
            return "No crime data available";
        }

        return results.get(0)[0].toString();
    }

    public List<Object[]> getCrimeStatistics() {
        return complaintRepository.findCrimeTypeCounts();
    }

    public List<Object[]> getLocationCrimeStatistics() {
        return complaintRepository.findLocationCrimeCounts();
    }
}
