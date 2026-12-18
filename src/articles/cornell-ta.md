I have been an undergraduate TA at Cornell since Fall 2024, for ECE 2100 (Introduction to Circuits) in Fall 2024, ECE 4800 (Optimal System Design and Analysis) in Fall 2025 and 2026, and ECE 4750 (Computer Architecture) in Fall 2026!

## Building the ECE 4800 final project

For ECE 4800 I built the final project's data pipeline, autograder infrastructure, and reference solutions.

The assignment asks students to write a battery dispatch policy for a grid-scale storage asset trading in the CAISO day-ahead energy market. Each team implements one function, which is called once per trading day and returns 24 numbers, the MWh exchanged with the grid in each hour. The battery holds 5 MWh with a ±2.5 MWh hourly exchange limit, starts full, and carries stored energy across days. Daily revenue is the negative sum of price times power, and the score is the sum over a full year. There are two variants, a lossless model and a lossy one with 95% efficiency, each with its own complete autograder.

Students are given the day-ahead net load forecast for today, plus seven days of history as matrices of forecast net load, realized net load, and realized prices. They are not given prices for the day they are scheduling. The project is therefore two problems. The first is to forecast prices from net load, and the second is to optimize dispatch against that forecast. The dispatch half is not difficult if the forecast prices are treated as correct, so most of the work is in not treating them as correct.

## Information leakage

The graded set is real market data that students do not have. This constrains what every student-facing message is allowed to say.

If a failure message says "day 47, 20XX-XX-XX, hour 19," a student can download that window and hard-code against it. So the simulator's failure class has two formatters. One gives positions as ordinals only, for example "day 7 of the run, hour 19," and is what students see. The other adds the date and is used only on stderr, which lands in the Gradescope log that staff can read and students cannot. Budget failures say that the run did not finish within its time budget rather than naming the day count, because the day count times 30 seconds reveals the length of the held-out year. The feasibility test reports a percentage of the budget used instead of a number of seconds.

## Enforcing the submission cap

The cap is per team, but Gradescope only shows a submitting account its own history, and a past submission entry carries only the submission time, the score, and an autograder error flag. The full results object is included for the most recent entry alone. The score is therefore the only signal available for every past attempt, and the rest of the design followed from that.

A hard-coded roster maps emails to teams, and the grader refuses to grade a submission that did not arrive as a Gradescope group submission, telling the student exactly who is missing and how to add them. Without that refusal, a team of three gets fifteen attempts instead of five. The key is emails rather than names, because names collide and Gradescope's numeric user IDs are only assigned after submission, so they cannot be pre-registered.

Score 0 is reserved as the marker for a submission that was never graded and does not count, and every refusal path writes 0. To make that marker unambiguous, there is a test that always passes and awards one free point, so that any run which reached the test suite scores above 0 however badly it does. That test file deliberately has no setup and imports nothing from the simulator, because an exception in a setUpClass takes the whole test class down, which would hand a graded run a 0 and silently refund the attempt.

## Reference solutions

I wrote a tiered set of reference solutions, which also served as the test fixtures. They range from a price-blind policy that buys on even hours and sells on odd ones, which is feasible but unprofitable and acts as a floor, up to a per-hour affine price model fit over the training year with a convex optimization dispatch stage.

I also wrote two things that are not solutions. The first is a linear program over the entire year with perfect foresight. It is not a legal submission and exists only to compute the revenue ceiling, so that a team's revenue can be read as a fraction of what was available rather than as a raw dollar figure. The second is a set of deliberately broken submissions, each a few lines long and each documented with the test numbers it should fail. They are how I tested the grader itself. Both were cheap to write, and I would write both first next time.

## Office hours

For ECE 2100 and ECE 4750, most of my work was office hours, helping students with their labs and their code.

Most of office hours is reading an unfamiliar problem quickly. A student arrives with their own design, their own bug, and their own idea of what is going wrong, and I usually had a few minutes to understand all three before saying anything useful. I then had to give a debugging suggestion clearly enough and confidently enough that it was worth acting on, while still saying when I was not sure. Sending someone down the wrong path costs them more time than admitting uncertainty does.

Office hours are also frequently tense. Students come in frustrated, often late at night, close to a deadline, and after they have already tried the obvious things. Staying calm and keeping the conversation on the problem itself is a large part of the job. I did not expect that going in.

## What I took away

The infrastructure is around 3,800 lines and almost none of it is the battery model. The model is six lines. The rest is robustness against honest mistakes, control over what each message reveals, and making sure that no failure mode silently costs a student an attempt. I did not expect the ratio to be that lopsided.

The platform's data model drove more of the design than the pedagogy did. The protocol where a score of 0 means never graded, the free point that makes that marker unambiguous, and the refusal to grade a non-group submission all follow from one fact, which is that Gradescope gives you a score for a past attempt and nothing else. Next time I would check what a platform can report before designing anything that depends on it.
