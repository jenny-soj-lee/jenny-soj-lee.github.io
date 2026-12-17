For my ECE 3140 / CS 3420 final project I built a fishing game where the controller is the
development board itself. You tilt the FRDM KL28Z to aim, hold SW3 to cast, and try to hook
a fish before the timer runs out. The board reads its own orientation off the three-axis
accelerometer and streams it over UART to a Python program that draws the game in Tkinter.

@video https://www.youtube.com/watch?v=RllKZZVoOJc | Catching fish by tilting the FRDM board

## How a tilt becomes a fishing hook

The flow is a loop between two machines. The firmware on the board watches the switches and
the accelerometer and reports what it sees; the Python side polls the serial port and turns
those reports into game state.

Pressing SW1 starts the game from the title page and restarts it from the game over page.
Once play begins the timer runs, fish swim across the water, and holding SW3 drops the hook.
While SW3 is held the hook tracks the board's orientation: it moves toward the y value the
accelerometer is reporting and keeps going until it reaches that value or you let go. When
the bottom tip of the hook meets a fish, the fish is removed and the score goes up by one.
When the timer expires everything halts and the game over page takes over.

Two edits to the course's provided code mattered more than their size suggests. The UART
example sent both accelerometer axes with a generous delay between packets; I cut the delay
and dropped the x value entirely, since the hook only moves along one axis and the unused
half of every packet was just latency between a tilt and the hook responding. The example
also clamped the rotation angle at 90 degrees. Raising that ceiling to 120 degrees made the
control feel noticeably smoother — the clamp had been truncating ordinary wrist movement, so
the hook kept hitting a limit before the player expected one.

## Building it in pieces

I worked up from the hardware rather than down from the game, because a bug at the boundary
between a board and a GUI is far harder to read than a bug inside either one.

First I ran the UART, switch, and accelerometer examples separately in MCUXpresso to
confirm I could talk to each piece, then merged them into a single program. Combining them
is where the first real bug appeared: the driver and board header files differed in subtle
ways between the three examples, and leaving out a file that only one of them needed broke
functionality in ways that did not point back to the missing import.

With the board side working I moved to the GUI, and deliberately built the game without any
hardware attached — the fish animation, the hook, and the collision test all driven by the
trackpad and keyboard. That meant that when I swapped in the accelerometer over pyserial,
any new bug was in the interface and not in the game logic. From there I added the timer,
then the start and game over pages.

## Two timer bugs

The more interesting bug was a timer that ran at double speed, but only after advancing from
the start page into the game. The cause was that the update function had been scheduled
twice: once by the page transition I triggered, and once by the game page's own
initialization. Each scheduled call kept rescheduling itself, so two independent countdown
loops were decrementing the same clock. It looked like a timing problem and was really a
duplicate-registration problem.

The second was simpler. Pressing SW1 during gameplay reset the timer, because SW1 was wired
to the start-game event no matter which page was open. Firing the event only when the
current page is the start or game over page fixed it.

Both come from the same root: the serial poll delivers button presses globally, with no
notion of which screen is listening. The fix in each case was to make a handler check its
context before acting.

## What I would change

The hook tracks a single axis, which is why dropping the x value cost nothing — but it is
also the game's main limitation. Reading both axes would let the hook move freely instead of
along a line, and the accelerometer is already reporting the data to do it.

Debugging across the serial boundary also stayed harder than it needed to be the whole way
through. Logging what the board sent alongside what Python received would have made the
double-timer bug obvious much sooner, since the symptom was in the GUI while my attention
kept going to the hardware.
