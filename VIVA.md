# Viva preparation and presentation notes

## Module 1
Q: How does login work? A: Controlled inputs update component state; form submission checks nonblank values and passes student details to App via onLogin. This is identification, not secure authentication.
Q: How are pages changed? A: App stores page in state and conditionally renders the appropriate component.

## Module 2
Q: What are props? A: Read-only inputs passed from parent to child. Question receives question, index, selected and onSelect.
Q: Why map? A: It converts the options array into radio input labels. Each option has a key.
Q: Why radio buttons? A: A question permits only one selected answer.

## Module 3
Q: How are answers stored? A: An array of selected option indices, initially null. Changing question index does not erase answers.
Q: How does the timer work? A: componentDidMount creates an interval and a deadline. Remaining seconds are computed from the current time. At zero the exam submits. componentWillUnmount clears the interval.
Q: Why use setState? A: React schedules a render when state changes. Functional setState avoids stale state when updating answers.
Q: How does navigation work? A: Current index is incremented, decremented or set directly; buttons disable at boundaries.

## Module 4
Q: How is score calculated? A: filter counts questions whose correct option index matches the stored answer. Percentage is score times 100 divided by question count.
Q: How is review rendered? A: map renders every question, selected answer and correct answer with conditional CSS classes.
Q: How is layout responsive? A: CSS grid and a media query switch the two-column exam to one column on narrow screens.

## Presentation script
1. Introduce ExamPortal and group members.
2. Explain how manual quizzes require separate timing and marking; our portal integrates these tasks.
3. Demonstrate login and instructions.
4. Explain reusable Question component and props.
5. Demonstrate navigation, answer persistence and timer.
6. Submit and explain score and review.
7. Explain React, JavaScript and CSS, and limitations.
8. Conclude with future backend authentication, database, question management and accessibility testing.

## Test evidence
Browser interaction test passed: login, instructions, answer selection, previous/next persistence, submission, score (1 correct, 1 incorrect, 8 unanswered), and retake reset. Full ten-minute expiry and mobile layout were not independently tested.
