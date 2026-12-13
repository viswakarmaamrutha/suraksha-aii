package suraksha_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import suraksha_backend.entity.Complaint;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
}