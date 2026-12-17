# Schedula – Smart Timetable Generator

Schedula creates weekly college timetables automatically using a **genetic algorithm**. Add faculty and subjects, choose the constraints, and the algorithm arranges lectures across the week.

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Step 1: Academic Details
![Academic Details](screenshots/generate-step1.png)

### Step 2: Subject Details
![Subject Details](screenshots/generate-step2.png)

### Step 3: Optimization Constraints
![Constraints](screenshots/generate-step3.png)

### Generated Timetable
![Generated Timetable](screenshots/timetable.png)

## Features
- Faculty management and subject setup (subject, code, assigned faculty, lectures per week)
- Configurable academic details: department, semester, academic year, division, working days and daily time slots
- Selectable constraints: faculty conflicts, classroom conflicts, subject distribution, faculty availability
- Genetic algorithm that searches for the best possible weekly timetable
- Weekly timetable view (Monday to Friday) with a Save Timetable option

## Tech Stack
| Layer | Technology |
|-------|------------|
| Backend | Java, Spring Boot |
| Frontend | React |
| Database | MySQL |
| Algorithm | Genetic Algorithm |

## How the Genetic Algorithm Works
1. **Population:** create many random timetables
2. **Fitness:** score each timetable, with penalties for faculty clashes, classroom clashes and uneven subject distribution
3. **Selection:** keep the best timetables
4. **Crossover:** combine two good timetables to make new ones
5. **Mutation:** randomly change a few slots to explore new options
6. **Repeat** until a clash-free (or best possible) timetable is found

## How to Run

**Prerequisites:** Java, Maven, Node.js, MySQL

1. Create a MySQL database named `schedula_db`
2. In `application.properties`, set your MySQL username and password
3. Start the backend:
   cd backend/timetable-generator
   mvn spring-boot:run
4. Start the frontend:
   cd frontend
   npm install
   npm run dev
5. Open http://localhost:5173

## Future Improvements
- More constraints (teacher preferences, lab slots, room capacity)
- Faster generation for larger inputs
- Export the timetable as PDF