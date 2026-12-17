package timetable_generator.algorithm;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Random;

import timetable_generator.entity.Subject;
import timetable_generator.entity.TimetableEntry;

public class GeneticAlgorithm {

    private final Random random = new Random();

    private final String[] days = {
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
    };

    private final String[] timeSlots = {
        "9:00 - 10:00",
        "10:00 - 11:00",
        "11:15 - 12:15",
        "12:15 - 1:15",
        "2:00 - 3:00",
        "3:00 - 4:00"
    };

    private static final int POPULATION_SIZE = 50;
    private static final int GENERATIONS = 100;
    private static final double MUTATION_RATE = 0.20;
    private static final int ELITE_COUNT = 5;

    public Population createInitialPopulation(List<TimetableEntry> timetableEntries) {

        List<Chromosome> chromosomes = new ArrayList<>();

        for (int i = 0; i < POPULATION_SIZE; i++) {

            List<TimetableEntry> timetable = copyTimetable(timetableEntries);

            shuffleTimetable(timetable);

            chromosomes.add(new Chromosome(timetable));
        }

        return new Population(chromosomes);
    }

    private List<TimetableEntry> copyTimetable(List<TimetableEntry> timetable) {

        List<TimetableEntry> copy = new ArrayList<>();

        for (TimetableEntry entry : timetable) {

            TimetableEntry newEntry = new TimetableEntry();

            newEntry.setDay(entry.getDay());
            newEntry.setTimeSlot(entry.getTimeSlot());
            newEntry.setSubject(entry.getSubject());
            newEntry.setFaculty(entry.getFaculty());

            copy.add(newEntry);
        }

        return copy;
    }

    private void shuffleTimetable(List<TimetableEntry> timetable) {

        List<String> positions = new ArrayList<>();

        for (String day : days) {
            for (String timeSlot : timeSlots) {
                positions.add(day + "|" + timeSlot);
            }
        }

        Collections.shuffle(positions, random);

        for (int i = 0; i < timetable.size(); i++) {

            String[] position = positions.get(i).split("\\|");

            timetable.get(i).setDay(position[0]);
            timetable.get(i).setTimeSlot(position[1]);
        }

        improveSubjectDistribution(timetable);
    }

    private void improveSubjectDistribution(List<TimetableEntry> timetable) {

        for (int i = 0; i < timetable.size(); i++) {

            TimetableEntry current = timetable.get(i);

            for (int j = i + 1; j < timetable.size(); j++) {

                TimetableEntry other = timetable.get(j);

                if (current.getSubject().equals(other.getSubject())
                        && current.getDay().equals(other.getDay())) {

                    List<String> shuffledDays = new ArrayList<>();

                    Collections.addAll(shuffledDays, days);
                    Collections.shuffle(shuffledDays, random);

                    for (String newDay : shuffledDays) {

                        boolean alreadyUsed = false;

                        for (TimetableEntry entry : timetable) {

                            if (entry != other
                                    && entry.getSubject().equals(other.getSubject())
                                    && entry.getDay().equals(newDay)) {

                                alreadyUsed = true;
                                break;
                            }
                        }

                        if (!alreadyUsed) {
                            other.setDay(newDay);
                            break;
                        }
                    }
                }
            }
        }
    }

    public double calculateFitness(Chromosome chromosome) {

        List<TimetableEntry> timetable = chromosome.getTimetable();

        double penalty = 0;

        for (int i = 0; i < timetable.size(); i++) {

            for (int j = i + 1; j < timetable.size(); j++) {

                TimetableEntry first = timetable.get(i);
                TimetableEntry second = timetable.get(j);

                boolean sameDay =
                        first.getDay().equals(second.getDay());

                boolean sameTime =
                        first.getTimeSlot().equals(second.getTimeSlot());

                boolean sameFaculty =
                        first.getFaculty().equals(second.getFaculty());

                boolean sameSubject =
                        first.getSubject().equals(second.getSubject());

                if (sameDay && sameTime) {
                    penalty += 100;
                }

                if (sameDay && sameTime && sameFaculty) {
                    penalty += 150;
                }

                if (sameDay && sameSubject) {
                    penalty += 25;
                }

                if (sameDay
                        && sameSubject
                        && areConsecutive(
                                first.getTimeSlot(),
                                second.getTimeSlot())) {

                    penalty += 8;
                }
            }
        }

        return 1.0 / (1.0 + penalty);
    }

    private boolean areConsecutive(String first, String second) {

        int firstIndex = getTimeSlotIndex(first);
        int secondIndex = getTimeSlotIndex(second);

        return firstIndex >= 0
                && secondIndex >= 0
                && Math.abs(firstIndex - secondIndex) == 1;
    }

    private int getTimeSlotIndex(String slot) {

        for (int i = 0; i < timeSlots.length; i++) {

            if (timeSlots[i].equals(slot)) {
                return i;
            }
        }

        return -1;
    }

    public void evaluatePopulation(Population population) {

        for (Chromosome chromosome : population.getChromosomes()) {

            chromosome.setFitness(
                    calculateFitness(chromosome)
            );
        }
    }

    public Chromosome getBestChromosome(Population population) {

        return population.getChromosomes()
                .stream()
                .max(Comparator.comparingDouble(Chromosome::getFitness))
                .orElse(null);
    }

    private Chromosome selectParent(Population population) {

        Chromosome first =
                population.getChromosomes()
                        .get(random.nextInt(population.getChromosomes().size()));

        Chromosome second =
                population.getChromosomes()
                        .get(random.nextInt(population.getChromosomes().size()));

        return first.getFitness() > second.getFitness()
                ? first
                : second;
    }

    private Chromosome crossover(
            Chromosome firstParent,
            Chromosome secondParent) {

        List<TimetableEntry> first =
                firstParent.getTimetable();

        List<TimetableEntry> second =
                secondParent.getTimetable();

        List<TimetableEntry> child =
                copyTimetable(first);

        if (child.size() < 2) {
            return new Chromosome(child);
        }

        int crossoverPoint =
                random.nextInt(child.size());

        for (int i = crossoverPoint; i < child.size(); i++) {

            child.get(i).setDay(second.get(i).getDay());
            child.get(i).setTimeSlot(second.get(i).getTimeSlot());
        }

        return new Chromosome(child);
    }

    public void mutate(Chromosome chromosome) {

        List<TimetableEntry> timetable =
                chromosome.getTimetable();

        if (timetable.size() < 2) {
            return;
        }

        int firstIndex =
                random.nextInt(timetable.size());

        int secondIndex =
                random.nextInt(timetable.size());

        while (secondIndex == firstIndex) {
            secondIndex =
                    random.nextInt(timetable.size());
        }

        TimetableEntry first =
                timetable.get(firstIndex);

        TimetableEntry second =
                timetable.get(secondIndex);

        String oldDay =
                first.getDay();

        String oldTime =
                first.getTimeSlot();

        first.setDay(second.getDay());
        first.setTimeSlot(second.getTimeSlot());

        second.setDay(oldDay);
        second.setTimeSlot(oldTime);
    }

    private Chromosome copyChromosome(Chromosome original) {

        Chromosome copy =
                new Chromosome(
                        copyTimetable(original.getTimetable())
                );

        copy.setFitness(original.getFitness());

        return copy;
    }

    public Chromosome run(List<TimetableEntry> timetableEntries) {

        Population population =
                createInitialPopulation(timetableEntries);

        Chromosome best = null;

        for (int generation = 0;
                generation < GENERATIONS;
                generation++) {

            evaluatePopulation(population);

            List<Chromosome> sorted =
                    new ArrayList<>(
                            population.getChromosomes()
                    );

            sorted.sort(
                    Comparator.comparingDouble(
                            Chromosome::getFitness
                    ).reversed()
            );

            if (best == null
                    || sorted.get(0).getFitness()
                    > best.getFitness()) {

                best = copyChromosome(sorted.get(0));
            }

            List<Chromosome> nextGeneration =
                    new ArrayList<>();

            for (int i = 0;
                    i < ELITE_COUNT
                    && i < sorted.size();
                    i++) {

                nextGeneration.add(
                        copyChromosome(sorted.get(i))
                );
            }

            while (nextGeneration.size()
                    < POPULATION_SIZE) {

                Chromosome parent1 =
                        selectParent(population);

                Chromosome parent2 =
                        selectParent(population);

                Chromosome child =
                        crossover(parent1, parent2);

                if (random.nextDouble()
                        < MUTATION_RATE) {

                    mutate(child);
                }

                nextGeneration.add(child);
            }

            population.setChromosomes(nextGeneration);
        }

        evaluatePopulation(population);

        Chromosome finalBest =
                getBestChromosome(population);

        if (best == null
                || (finalBest != null
                && finalBest.getFitness()
                > best.getFitness())) {

            best = copyChromosome(finalBest);
        }

        return best;
    }

    public List<TimetableEntry> createTimetableEntries(
            List<Subject> subjects) {

        List<TimetableEntry> entries =
                new ArrayList<>();

        int subjectIndex = 0;

        for (Subject subject : subjects) {

            int lectures =
                    subject.getLecturesPerWeek();

            for (int i = 0; i < lectures; i++) {

                TimetableEntry entry =
                        new TimetableEntry();

                int dayIndex =
                        (i + subjectIndex)
                        % days.length;

                int timeIndex =
                        (i * 2 + subjectIndex)
                        % timeSlots.length;

                entry.setDay(
                        days[dayIndex]
                );

                entry.setTimeSlot(
                        timeSlots[timeIndex]
                );

                entry.setSubject(
                        subject.getName()
                );

                entry.setFaculty(
                        subject.getFaculty()
                );

                entries.add(entry);
            }

            subjectIndex++;
        }

        return entries;
    }
}