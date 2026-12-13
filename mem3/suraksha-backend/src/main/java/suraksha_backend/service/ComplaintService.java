package suraksha_backend.service;
import java.util.List;
import org.springframework.stereotype.Service;
import suraksha_backend.entity.Complaint;
import suraksha_backend.repository.ComplaintRepository;

@Service
public class ComplaintService {

    private final ComplaintRepository repository;
     public ComplaintService(ComplaintRepository repository) {
        this.repository = repository;
    }

    public Complaint submitComplaint(Complaint complaint) {
        complaint.setStatus("PENDING");
        return repository.save(complaint);
    }

    public Complaint getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public List<Complaint> getAll() {
        return repository.findAll();
    }
    public Complaint updateStatus(Long id, String status) {
        Complaint c = repository.findById(id).orElse(null);
        if (c == null) return null;
        c.setStatus(status);
        return repository.save(c);
    }
}




    

