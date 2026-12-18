During my 7 month co-op at AMD, I worked on the DDR PHY RTL team in Boxborough, Massachusetts! 

## Reset domain crossing

One of my significant responsibilities during my co-op term was to own the reset domain crossing (RDC) methodology across all active IP's. This involved learning about RDC (i.e., how it occurs, how it impacts the chip's functionality, how to resolve RDC errors), Siemens Questa RDC (the EDA tool the team used to analyze the design), and working with RTL owners to resolve issues as the RTL was continually updated with new features. 

RDC verification is a critical step in preparing the product for sign-off, as all errors must be resolved before the code is frozen and given to the Physical Design team. This task gave me experience in technical communication, working under tight deadlines, and making design choices for production-ready RTL, as there were often last minute code changes/updates 2-3 weeks before code freeze, meaning there were always new errors popping up to resolve as quickly as possible.

## Tooling

As part of the company's AI-forward work initiative, I created a wide array of Python tools for my team. One significant project of mine was to create a script that could use AI inference to generate SystemVerilog testbenches for specific modules. 

The goal of this project was to assist engineers in quickly debugging their RTL modules by generating the entire verification flow and test cases. Python regex parsing was used to analyze a specified RTL module, detect any sub-modules, replace IP-specific placeholders (which is necessary for build), and create a run script based on a template. AI inference by OpenAI's Codex (a CLI-based programming tool) was used to read the entire RTL implementation and generate meaningful test cases to verify the module's functionality. I began this project early into my co-op term, and it was continually updated and improved throughout my time at the company. One of the most significant impacts of this project was the improvement in engineers' efficiency. Creating a SystemVerilog testbench manually can take anywhere around 2 hours; the script I created ran in at most 10 minutes.

## What I took away

Having ownership over the RDC verification meant something I did not expect going in. The technical aspects of the project (i.e., learning how reset domain crossings happen, what they break, and how Questa flags them) were expected and engaging to learn. Most of the work, though, was clear communication. Closing an error usually meant asking an RTL owner to change code they had already written and verified, so I had to explain why the crossing was unsafe and what the fix would require. Accuracy mattered as much as the explanation did. If I raised an issue and was wrong about it, the cost was the owner's time as well as mine, and the next conversation started from a worse position, so I checked my reading of the design and of the tool's report before bringing anything to anyone. Owning a methodology is less about running the tool than about being the person whose analysis other engineers are willing to act on.

Convincing other engineers to use my AI tools in their design flows asked the same thing of me. I needed full confidence in the tools' efficacy, and the user interface had to be intuitive enough that an engineer unfamiliar with the tool could adopt it quickly. A script that saves ninety minutes saves nothing if its output is not trusted or if running it requires reading the source first. Writing a tool is the smaller half of the work; the rest is making it something another engineer will choose to use.
