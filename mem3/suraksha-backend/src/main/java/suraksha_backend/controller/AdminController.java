package suraksha_backend.controller;

import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import suraksha_backend.entity.Complaint;
import suraksha_backend.repository.UserRepository;
import suraksha_backend.service.ComplaintService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {

    private final ComplaintService service;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AdminController(ComplaintService service, UserRepository userRepository) {
        this.service = service;
        this.userRepository = userRepository;
    }

    private boolean isAdmin(String email, String password) {
        if (email == null || password == null) return false;
        return userRepository.findByEmail(email)
            .filter(u -> "ADMIN".equals(u.getRole()))
            .filter(u -> encoder.matches(password, u.getPassword()))
            .isPresent();
    }

    @GetMapping("/complaints")
    public ResponseEntity<?> viewAll(
            @RequestHeader(value = "X-Email", required = false) String email,
            @RequestHeader(value = "X-Password", required = false) String password) {
        if (!isAdmin(email, password)) {
            return ResponseEntity.status(403).body("Admin access only");
        }
        List<Complaint> all = service.getAll();
        return ResponseEntity.ok(all);
    }

    @PutMapping("/complaints/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            @RequestHeader(value = "X-Email", required = false) String email,
            @RequestHeader(value = "X-Password", required = false) String password) {
        if (!isAdmin(email, password)) {
            return ResponseEntity.status(403).body("Admin access only");
        }
        Complaint updated = service.updateStatus(id, body.get("status"));
        if (updated == null) {
            return ResponseEntity.status(404).body("Complaint not found");
        }
        return ResponseEntity.ok(updated);
    }
}