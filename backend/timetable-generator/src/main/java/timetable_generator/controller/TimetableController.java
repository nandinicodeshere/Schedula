package timetable_generator.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import timetable_generator.entity.TimetableEntry;
import timetable_generator.repository.TimetableEntryRepository;

@RestController
@RequestMapping("/api/timetable")
@CrossOrigin(origins = "http://localhost:5173")
public class TimetableController {

    private final TimetableEntryRepository timetableEntryRepository;

    public TimetableController(TimetableEntryRepository timetableEntryRepository) {
        this.timetableEntryRepository = timetableEntryRepository;
    }

    @GetMapping
    public List<TimetableEntry> getTimetable() {
        return timetableEntryRepository.findAll();
    }

    @PostMapping
    public List<TimetableEntry> saveTimetable(@RequestBody List<TimetableEntry> entries) {
        timetableEntryRepository.deleteAll();
        return timetableEntryRepository.saveAll(entries);
    }
}