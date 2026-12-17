package timetable_generator.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import timetable_generator.algorithm.Chromosome;
import timetable_generator.algorithm.GeneticAlgorithm;
import timetable_generator.entity.Subject;
import timetable_generator.entity.TimetableEntry;
import timetable_generator.repository.SubjectRepository;


@RestController
@RequestMapping("/api/algorithm")
@CrossOrigin(origins = "http://localhost:5173")
public class GeneticAlgorithmController {

    
    private final SubjectRepository subjectRepository;

    public GeneticAlgorithmController(
            
            SubjectRepository subjectRepository) {

            this.subjectRepository = subjectRepository;
    }

    @GetMapping("/run")
    public List<TimetableEntry> runAlgorithm() {

        List<Subject> subjects =
        subjectRepository.findAll();

       GeneticAlgorithm geneticAlgorithm =
        new GeneticAlgorithm();

       List<TimetableEntry> entries =
        geneticAlgorithm.createTimetableEntries(subjects);

       Chromosome best =
        geneticAlgorithm.run(entries);

        return best.getTimetable();
    }

    @GetMapping("/subjects")
    public List<Subject> getSubjectsForAlgorithm() {
        return subjectRepository.findAll();
    }
}