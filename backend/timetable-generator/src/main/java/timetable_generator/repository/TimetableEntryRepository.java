package timetable_generator.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import timetable_generator.entity.TimetableEntry;

public interface TimetableEntryRepository extends JpaRepository<TimetableEntry, Long> {

}