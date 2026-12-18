For my ECE 3140 / CS 3420 final project, I built a fishing simulation game where the controller is the development board itself!

@video https://www.youtube.com/watch?v=RllKZZVoOJc | Catching fish by tilting the FRDM board

## Design

The game uses the FRDM KL28Z board's three-axis accelerometer and the SW3 push-button as its primary inputs, and the GUI is built with Python's Tkinter toolkit. The board reports what the switches and the accelerometer are doing over UART, and the Python program polls the serial port and turns those reports into game state.

Pressing SW1 starts the game from the start page and restarts it from the game over page. Once the game begins, the GUI shows fish moving in water and a timer limits how long the player has. To catch a fish, the user presses SW3 while moving the board, which makes the fishing hook appear. While SW3 is held, the hook moves toward the y value parsed from the accelerometer, and keeps moving so long as the current y value is not equal to that value and until SW3 is released. If the bottom tip of the hook touches a fish, the fish is deleted and the score is incremented. When the timer runs out, the player is moved to the game over page.

I used the UART, switch, and accelerometer examples provided by the course staff as reference for interfacing with the board, and combined the three into one file.

I made two edits to the provided UART code that mattered more than their size suggests. The example sent both accelerometer axes with a delay between packets, and I cut the delay and sent only the y value, since the hook moves along one axis and the unused half of each packet was latency between a tilt and the hook responding. The example also upper bounded the angle of rotation at 90 degrees, and I changed it to 120 degrees. The clamp had been truncating ordinary wrist movement, so the hook was hitting a limit before the player expected one, and raising it made the gameplay noticeably smoother.

## Testing and debugging

I approached this project incrementally, because a bug at the boundary between a board and a GUI is harder to read than a bug inside either one.

I first tested the UART, accelerometer, and switch code separately in MCUXpresso to confirm I could interface with the board correctly, then began combining them. One bug I ran into here was that there were subtle differences in the driver and board header files between the three examples, so if I did not import all of the relevant files, I could not achieve proper functionality, and the failure did not point back to the missing import.

With the hardware interface working, I moved on to the GUI. Before connecting the board, I made sure I could get proper game functionality using the laptop trackpad and the keyboard. This meant that when I swapped in the accelerometer over pyserial, any new bug was in the interface and not in the game logic. I started with only the gameplay page, added the game timer once the accelerometer and SW3 moved the hook correctly, and then added the start and game over pages.

## Two timer bugs

The more interesting bug was that the timer ran twice as fast after moving from the start page to the main game page. The function that updates the timer was running twice, once when I prompted the switch from the start page to the game page and once when the game page initialized. Each scheduled call rescheduled itself, so two independent countdown loops were decrementing the same clock. It looked like a timing problem and was really a duplicate registration problem.

The second bug was simpler. Pressing SW1 in the main game page reset the timer, because SW1 was bound to the start game event regardless of which page was open. I fixed this by firing the SW1 event only if the current page was the start or game over page.

Both bugs have the same root cause. The serial poll delivers button presses globally, with no notion of which screen is listening, so the fix in each case was to make a handler check its context before acting.

## What I would change

The hook tracks a single axis, which is why dropping the x value cost nothing, but it is also the main limitation of the game. Reading both axes would let the hook move freely instead of along a line, and the accelerometer is already reporting the data to do it.

Debugging across the serial boundary also stayed harder than it needed to be. Logging what the board sent alongside what Python received would have found the double timer bug much sooner, since the symptom was in the GUI while I kept looking at the hardware.
