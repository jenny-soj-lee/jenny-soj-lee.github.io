During my 7 month co-op at AMD, I worked on the DDR PHY RTL team in Boxborough, Massachusetts! 

## Reset domain crossing

One of my significant responsibilities during my co-op term was to own the reset domain crossing (RDC) methodology across all active IP's. This involved learning about RDC (i.e., how it occurs, how it impacts the chip's functionality, how to resolve RDC errors), Siemens Questa RDC (the EDA tool the team used to analyze the design), and working with RTL owners to resolve issues as the RTL was continually updated with new features. 

RDC verification is a critical step in preparing the product for sign-off, as all errors must be resolved before the code is frozen and given to the Physical Design team. This task gave me experience in technical communication, working under tight deadlines, and making design choices for production-ready RTL. 

## Tooling

As part of the company's AI-forward work initiative, I created a wide array of Python tools for my team. One significant project of mine was to create a script that could use AI inference to generate SystemVerilog testbenches for specific modules. 

The goal of this project was to assist engineers in quickly debugging their RTL modules by generating the entire verification flow and test cases. Python regex parsing was used to analyze a specified RTL module, detect any sub-modules, replace IP-specific placeholders (which is necessary for build), and create a run script based on a template. AI inference by OpenAI's Codex (a CLI-based programming tool) was used to read the entire RTL implementation and generate meaningful test cases to verify the module's functionality. I began this project early into my co-op term, and it was continually updated and improved throughout my time at the company. 

## What I took away

add