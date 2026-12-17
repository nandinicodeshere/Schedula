package timetable_generator.algorithm;

import java.util.List;

import timetable_generator.entity.TimetableEntry;

public class Chromosome {

    private List<TimetableEntry> timetable;
    private double fitness;

    public Chromosome(List<TimetableEntry> timetable) {
        this.timetable = timetable;
        this.fitness = 0;
    }

    public List<TimetableEntry> getTimetable() {
        return timetable;
    }

    public void setTimetable(List<TimetableEntry> timetable) {
        this.timetable = timetable;
    }

    public double getFitness() {
        return fitness;
    }

    public void setFitness(double fitness) {
        this.fitness = fitness;
    }
}