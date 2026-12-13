
package com.crime.controller;

import com.crime.model.Complaint;
import com.crime.service.ComplaintService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/complaints")
@CrossOrigin
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public Complaint addComplaint(@RequestBody Complaint complaint) {
        return complaintService.saveComplaint(complaint);
    }

    @GetMapping
    public List<Complaint> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    @GetMapping("/{id}")
    public Complaint getComplaintById(@PathVariable Long id) {
        return complaintService.getComplaintById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteComplaint(@PathVariable Long id) {
        complaintService.deleteComplaint(id);
        return "Complaint deleted successfully!";
    }

    @GetMapping("/count/{crimeType}")
    public long countByCrimeType(@PathVariable String crimeType) {
        return complaintService.countByCrimeType(crimeType);
    }

    @GetMapping("/statistics/total-count")
    public long getTotalComplaints() {
        return complaintService.getTotalComplaints();
    }

    @GetMapping("/statistics/location/{location}")
    public long countByLocation(@PathVariable String location) {
        return complaintService.countByLocation(location);
    }

    @GetMapping("/statistics/most-reported-crime")
    public String getMostReportedCrimeType() {
        return complaintService.getMostReportedCrimeType();
    }

    @GetMapping("/statistics/crime-types")
    public List<Object[]> getCrimeStatistics() {
        return complaintService.getCrimeStatistics();
    }

    @GetMapping("/statistics/locations")
    public List<Object[]> getLocationCrimeStatistics() {
        return complaintService.getLocationCrimeStatistics();
    }
}
