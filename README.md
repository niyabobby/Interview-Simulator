# INTERVIEW SIMULATOR

A web-based interview practice platform that helps students rehearse answering questions under time pressure, with instant feedback and progress tracking across sessions.

#### Live demo: 
Built with HTML, CSS, and JavaScript. No frameworks, no backend, no database.

## Why I Built This
Many students feel nervous in interviews because they only read questions or watch videos, and never practise answering on the spot. This project recreates that pressure in a simple, beginner-friendly way: one question at a time, a running timer, and feedback right after each answer.

## Features
- 4 interview categories: HR & Behavioral, Technical, Aptitude & Logic, and Communication (5 questions each, 20 in total)
- One question at a time for a focused, realistic experience
- Per-question timer that tracks how long each answer takes
- Live word count while typing the answer
- Rule-based feedback after each answer, based on response time and answer length
- Progress bar showing how far through the session you are
- Results summary with overall score, average response time, number of questions answered, and a per-question time breakdown
- Session history saved in the browser's Local Storage, so you can compare past attempts
- Retry and Home options at the end of every session
  
## How It Works
1. Choose a category and a difficulty level on the home screen.
2. Click Start Interview. Questions appear one at a time and the timer starts.
3. Type your answer and click Submit Answer to get feedback.
4. Click Next Question until the session ends.
5. View your score, average time, and question-wise breakdown.
6. Click Past Sessions on the home screen to see your earlier results.

## Feedback Rules
| Condition | Feedback |
|---|---|
| Answered within 20 seconds with 20 or more words | Excellent answer with good confidence and timing. |
| Answered within 40 seconds | Good answer. Try to improve more. |
| Took more than 40 seconds | You took more time. Practice more. |

The final score is calculated from the average response time (faster average time gives a higher score, with a minimum of 50%).

## Tech Stack
- HTML
- CSS
- JavaScript
- Local Storage

## Project Structure
```
Interview-Simulator/
├── index.html      # Page structure (welcome, interview, and results screens)
├── design.css      # Styling
├── logic.js        # Application logic
└── README.md
```

## Run Locally
1. Clone the repository: https://github.com/niyabobby/Interview-Simulator.git
2. Open the folder and double-click `index.html` in your browser.

No installation or build step is needed.


## Future Improvements
- Make the difficulty levels change the questions (the selection is currently saved to history but uses the same question set)
- Add more questions to each category
- AI-based answer evaluation
- Voice-based answers
- Online database for storing history across devices
- Charts for performance analytics
