The auxiliary board is the PCB that runs the external lighting system and the windshield wiper on Cornell Electric Vehicles' car for the Shell Eco Marathon!

## Requirements

Article 50 of the competition rulebook requires a functional external lighting system: front headlights, front and rear turn indicators, red rear brake lights, red rear running lights, and a hazard function. Every element has to be clearly visible in both daylight and nighttime conditions. The board has to have the electrical capability to control all of these, plus the wiper. The hazard function is programmed off the indicator channels rather than built as a separate circuit, since the rule asks for the function and not for dedicated hardware.

This project existed before I joined the team, so the background research was mostly reading previous revisions, including the 2024 Safety Board, to understand what had already been decided and why.

## Moving off the ATmega2560

Every earlier version of the board used the ATmega2560 (Arduino Mega). The team kept running into issues with its flash capability, so in the December 2025 revision I changed the design to use the RP2040 (Raspberry Pi Pico).

The RP2040 supports up to 16 MB of off-chip flash over a dedicated QSPI bus, which addresses the original problem directly. It has 30 GPIO pins, four of which can be used as analog inputs, which is more than the lighting and wiper channels need. Unlike the ATmega2560, it does not need a separate USB chip and can be connected to a USB connector directly, which removes a part from the board. I also verified the microcontroller's functionality on the CEV Pico before committing the auxiliary board to it.

The tradeoff is that the RP2040 has a working voltage of 3V3 where the ATmega2560 ran at 5V, so the design needed an LDO added to power the microcontroller.

## Power rails

Since the May 2025 design, the board has been powered directly from a 48V input. Two buck converter systems step that down to 5V and 12V, and an LDO steps the 5V rail down to 3V3 for the microcontroller. The 12V rail runs the brake lights, headlights, and running lights. The 5V rail runs the indicator lights and the windshield wiper.

The buck converter IC is the LMR36520ADDAR. Its input voltage range is 4.2V to 65V, which covers the 48V input with margin on both sides, its output range is 1V to 95% of V_IN, and it is rated at 90% efficiency at 24 VIN, 5 VOUT, 1A at 400kHz.

The LDO is the LD1117ADT33TR. I chose it because it is the same part already used to step the USB connector's 5V down to 3V3, so reusing it meant one fewer unique component to source. It has a low dropout voltage of 1.15V typical at IOUT = 1A and 25 °C, a fixed 3.3V output, and a quiescent current of 5mA typical.

The design also uses three ISO7741BDWR digital isolators to implement the SPI bus. They draw 1.5mA per channel at 1Mbps, have a propagation delay of 10.7ns typical on 5V supplies, and have a supply range of 2.25V to 5.5V, which covers every rail on the board.

## Hand calculations

The only values I calculated by hand were the inductances for the buck converter switching, using the equation from the LMR36520 datasheet:

> L = (V_IN − V_OUT) / (f_SW · K · I_OUT,max) · (V_OUT / V_IN)

With a 48V input, f_SW of 400kHz, K of 0.4, and I_OUT,max of 2A, this gives 28.125 µH for the 12V rail, which I rounded to a standard value of 27 µH, and 13.997 µH for the 5V rail.

These are not the datasheet's recommended values, which are 33 µH at 12V and 10 µH at 5V. My results are lower than the datasheet on one rail and higher on the other, which is the input voltage showing up. TI calculated the recommended values assuming a 24V input, and the board runs on 48V, so using the table directly would have been wrong on both rails.

I did use the rest of the recommended values from that table: 2 × 22 µF output capacitance at 5V and 4 × 10 µF at 12V, 2 × 4.7 µF + 220 nF input capacitance, no feedforward capacitor, and the feedback dividers that set each rail, 100 k over 24.9 k for 5V and 100 k over 9.09 k for 12V. The same equation that forced me to recalculate the inductances is what justifies reusing these. V_IN appears only in the inductance expression. The feedback divider is set by the output voltage, and the capacitor values follow from ripple and load transient rather than from the input rail, so they carry over to a 48V design unchanged.

I confirmed this rather than assuming it. The LTspice simulations used my calculated inductances together with the borrowed component values and reproduced the expected behavior, which validated both at once.

For the status LEDs, the series resistor values came from the standard (V_S − V_F) / I_F.

## Testing plan

I planned the bring-up so that each stage verifies the one beneath it, instead of populating the whole board and debugging all of it at once:

- Solder the buck converter circuitry and verify 5V and 12V output
- Solder the LDO and verify 3V3 output
- Solder the rest of the components
- Test blinking on the on-board LED with basic firmware
- Verify functionality with the actual LED strip lights used on the car
- Verify functionality with the wiper servo
- Celebrate

As of the December 2025 revision, the buck converter circuitry has been verified in hardware, so the simulations held.

I left for my co-op in January 2026, after the design was finished but before the rest of the bring-up was done, so another member of the team carried it out from here. Writing the plan as an ordered sequence mattered more because of that than it would have if I had been running it myself. Someone who did not make these component choices has to be able to work through the stages, and know at each one which rail or which part is being proven, without having to reconstruct my reasoning first.

## Where it stands

This is the project I have learned the most hardware on. The design is mine through the December 2025 revision and the power stage is verified. Handing off a board I had not seen come up in full was its own exercise, and it is the part of the project I would do differently, mostly by writing down more of why each part was chosen rather than only what was chosen.
