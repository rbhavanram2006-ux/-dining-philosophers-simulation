# Dining Philosophers Simulation

A browser-based visualization of the classic Dining Philosophers synchronization problem.

## Features

- Five philosophers and five forks
- Real-time philosopher states
- Deadlock demonstration
- Deadlock prevention mode
- Start, pause and reset controls
- Adjustable simulation speed
- Event log
- Responsive HTML/CSS/JavaScript interface

## How to Run

Open `index.html` in any modern web browser.

No server or external dependency is required.

## Concept

Each philosopher needs two shared forks to eat. In the deadlock demonstration, every philosopher first takes one fork and waits for the next one. This produces circular wait and deadlock.

The prevention mode limits the number of philosophers competing for forks to four. This breaks the circular-wait condition and allows the system to make progress.

## Files

- `index.html` - user interface
- `style.css` - styling and layout
- `script.js` - simulation logic
- `README.md` - project documentation
