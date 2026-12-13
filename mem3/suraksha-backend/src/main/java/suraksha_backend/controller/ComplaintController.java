package suraksha_backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import suraksha_backend.entity.Complaint;
import suraksha_backend.service.ComplaintService;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin
public class ComplaintController {

    private final ComplaintService service;

    public ComplaintController(ComplaintService service) {
        this.service = service;
    }

    @PostMapping
    public Complaint submit(@RequestBody Complaint complaint) {
        return service.submitComplaint(complaint);
    }

    @GetMapping("/{id}")
    public Complaint getOne(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping
    public List<Complaint> getAll() {
        return service.getAll();
    }
}