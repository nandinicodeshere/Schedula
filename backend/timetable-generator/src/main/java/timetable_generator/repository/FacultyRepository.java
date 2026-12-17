package timetable_generator.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import timetable_generator.entity.Faculty;

public interface FacultyRepository extends JpaRepository<Faculty, Long> {

}