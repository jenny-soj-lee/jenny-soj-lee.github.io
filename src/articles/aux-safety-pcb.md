Cornell Electric Vehicles races in the Shell Eco Marathon, where a car does not pass
inspection on efficiency alone — it has to be road-legal. Article 50 of the rulebook spells
out what that means for lighting: front headlights, front and rear turn indicators, red
rear brake lights, red rear running lights, and a hazard function, with every element
bright enough to be clearly distinguishable in both daylight and darkness.

The auxiliary board is the PCB that drives all of it, plus the windshield wiper. Hazards run
off the same indicator channels in firmware rather than as a separate circuit, which is
allowed — the rule asks for the function, not for dedicated hardware. Everything the safety
requirements ask the car to do, this one board has to have the electrical capability to
control.

I inherited the project rather than started it, which meant the first real work was reading
backwards — through previous revisions, including the 2024 Safety Board — to understand why
each decision had been made before I changed any of them.

## Moving off the ATmega2560

Every earlier version of the board ran on an ATmega2560, the Arduino Mega part. It kept
running into flash problems, and in the December 2025 revision I moved the design to the
RP2040 instead.

The case for the swap was not only that the old part was giving trouble. The RP2040
supports up to 16 MB of off-chip flash over a dedicated QSPI bus, which is what addresses
the original complaint directly. It exposes 30 GPIO pins, four of which can serve as analog
inputs — comfortably more than the lighting and wiper channels need. And unlike the
ATmega2560, it does not need a separate USB chip; it connects to a USB connector directly,
which removes a part from the board. I also had the benefit of the CEV Pico already in
hand, so I could verify the microcontroller's behavior on known-good hardware before
committing the auxiliary board to it.

The swap was not free. The RP2040 works at 3V3 where the 2560 ran at 5V, so the design
needed an LDO added just to power the microcontroller.

## Getting from 48 V to three rails

Since the May 2025 design the board has been fed directly from a 48 V input, which has to
become three usable rails. Two buck converter systems step 48 V down to 5 V and 12 V, and an
LDO steps the 5 V rail down again to 3V3 for the microcontroller. The 12 V rail runs the
brake lights, headlights, and running lights; the 5 V rail runs the indicator lights and the
windshield wiper.

For the buck converters I chose the LMR36520ADDAR. Its 4.2 V–65 V input range covers the
48 V input with margin on both sides, its output range runs from 1 V up to 95% of V_IN, and
it is rated at roughly 90% efficiency at 24 V in, 5 V out, 1 A at 400 kHz — efficiency being
the one thing an Eco Marathon car is never allowed to be careless about.

The LDO is the LD1117ADT33TR, and I picked it partly because it was already on the board:
the same part steps the USB connector's 5 V down to 3V3. Reusing it meant one fewer unique
component to source and stock. It drops 1.15 V typical at 1 A and 25 °C, offers a fixed 3.3 V
output, and draws 5 mA typical quiescent.

The design also carries three ISO7741BDWR digital isolators to implement the SPI bus, at
1.5 mA per channel at 1 Mbps, 10.7 ns typical propagation delay on 5 V supplies, and a
2.25 V–5.5 V supply range that spans every rail on the board.

## Calculating the switching inductance

The only values I had to derive by hand were the inductances for the buck converter
switching, using the equation from the LMR36520 datasheet:

> L = (V_IN − V_OUT) / (f_SW · K · I_OUT,max) · (V_OUT / V_IN)

At a 48 V input, 400 kHz switching, a ripple factor K of 0.4 and 2 A maximum output
current, that gives 28.125 µH for the 12 V rail — rounded to a standard 27 µH — and
13.997 µH for the 5 V rail.

Those are not the datasheet's numbers. TI's recommended values table lists 33 µH at 12 V and
10 µH at 5 V, and the interesting part is that my results do not miss in a consistent
direction: lower than the datasheet on one rail, higher on the other. That is the input
voltage showing up. TI tabulated for a 24 V input and the board runs on 48 V, so taking the
table at face value would have been wrong on both rails.

Every other value I did take from that table — 2 × 22 µF output capacitance at 5 V and
4 × 10 µF at 12 V, 2 × 4.7 µF + 220 nF input capacitance, no feedforward capacitor, and the
feedback dividers that actually set each rail, 100 k over 24.9 k for 5 V and 100 k over
9.09 k for 12 V. Reusing them is justified by the same equation that forced me to
recalculate the inductors: V_IN appears only in the inductance expression. The feedback
divider is fixed by the output voltage, and the capacitor selections follow from ripple and
load transient rather than the input rail, so all of it carries over to 48 V unchanged.

I designed the board on that reasoning and then confirmed it rather than trusting it:
LTspice simulations built on my calculated inductances and the borrowed component values
reproduced the expected behavior, validating both at once.

The status LED series resistors came from the standard (V_S − V_F) / I_F.

## Bringing the board up

Rather than populate the whole board and debug a black box, I planned the bring-up so each
stage proves the one beneath it:

- Solder the buck converter circuitry first and verify 5 V and 12 V at the outputs
- Add the LDO and verify 3V3
- Populate the remaining components
- Blink the on-board LED with minimal firmware, to confirm the microcontroller is alive
- Test against the real LED strip lights the car uses for its external lighting
- Test against the wiper servo
- Celebrate

As of the December 2025 revision the buck converter circuitry is verified in hardware — the
simulations held. The rest of the bring-up is ahead of me.

## Where it stands

This has been the project I have learned the most hardware on, and most of the time it has
genuinely been fun. The honest status is that the power stage works and the rest is still
to be proven. I am hoping it comes up clean, and I will find out what the next revision
needs from whatever breaks.
