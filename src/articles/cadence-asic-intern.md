During the summer of 2025, I interned on the digital ASIC design side at Cadence Design Systems, in San Jose, CA!

## Using industry EDA tools for the first time

This internship was the first time I used industry standard EDA tools. Coursework had given me RTL and the ideas behind synthesis and physical design, but not the tools that actually carry a design from one to the other. I used Cadence Genus for synthesis and Cadence Innovus for place and route, and drove both with Tcl.

The part that did not carry over from coursework was that the flow is a sequence of stages rather than a single step, and a decision made early is paid for much later. Constraints written at synthesis determine what Innovus is able to do, and a floorplan that looks reasonable can produce congestion that only appears after routing. Most of my time went to reading reports and working backward from a bad result to the stage that caused it, rather than to writing the commands themselves.

## The sous-vide controller on SkyWater 130nm

The first design was a kitchen sous-vide controller, synthesized and implemented on the SkyWater 130nm node. This was the node the intern group had been given. I worked on cutting routing congestion hotspots, closing timing, and optimizing for power, performance, and area.

## Changing the node for the HiFi3 audio engine

The second design was the Tensilica HiFi3 Audio Engine, which I also started on SkyWater 130nm. I kept optimizing for PPA and kept getting smaller and smaller returns, and eventually it became clear that what I was hitting was not a problem with the design or with my constraints. It was the node. At 130nm the standard cells are large, the parasitic capacitances are high, and the transistors switch slowly, so past a certain point the area, power, and timing numbers are set by the technology rather than by anything I could do in Genus or Innovus.

Since 130nm was the only node we had been given, I looked for another one and found GPDK 45nm in a training course demo. I imported it and brought the HiFi3 design up on it. I was the only intern in the group who did this, and the design produced the best PPA results of the group.

## What I took away

Learning the tools mattered less than learning to read what they were telling me. Genus and Innovus will both produce a result from a bad setup without complaining, so the reports are the only place the problem shows up. Getting a good result meant tracing a timing violation or a congestion hotspot back to the constraint or the floorplan decision that caused it, which is a different skill than knowing which command to run. The tool does not tell you what is wrong, it tells you what happened, and the difference between those two things is most of the work.

The node change taught me something I did not expect from an internship project. I spent a while assuming the ceiling was mine, because the node was a given and my optimization was the variable. It was worth asking whether the thing I had been handed was actually fixed. Checking the premises of a problem is not the same as working around them, and in this case the premise was the part that could move.
