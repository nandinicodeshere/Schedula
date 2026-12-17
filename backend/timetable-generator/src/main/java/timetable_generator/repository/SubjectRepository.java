package timetable_generator.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import timetable_generator.entity.Subject;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
}
