Most routing software answers one question: what is the shortest way there? For an
electric vehicle that is the wrong question. A short route over a ridge can cost more
energy than a longer one around it, and a downhill stretch can actually give energy back
through regenerative braking. For my ECE 4800 final project I built a route planner that
optimizes for energy instead of distance, and then checked how much that choice actually
matters.

## Finding out what drives energy use

I started with the Electric Vehicle Trip Energy Consumption Dataset to see which variables
were worth modeling at all. Distance dominated, correlating with energy consumption at
0.92, and speed turned out to be almost irrelevant at 0.02 — so I dropped speed from the
model entirely. The dataset also gave me a baseline consumption rate of 0.38182 kWh per
mile to build on.

The flat correlation on everything but distance was itself a clue. Checking the latitude
and longitude showed the trips were all recorded in Shanghai, which is very flat. The
dataset had not shown me that terrain does not matter; it had shown me that terrain had
never been varied. That sent me to Liu et al. (2017) on road gradient, and made elevation
the thing worth adding.

## Building the model

I pulled road networks from OpenStreetMap through OSMnx as a directed graph, then queried
the Open-Meteo Elevation API for the elevation at every node. The difference in elevation
across each edge gives that segment its road grade, and a piecewise function converts
grade into an energy adjustment — from −0.332 kWh/mi on steep descents, where braking
recovers energy, up to +0.552 kWh/mi on the steepest climbs.

Each edge then carries a weight that blends the two objectives, with a trade-off parameter
I set to 0.5 so energy and distance count equally:

> w = α · energy_cost(u, v) + (1 − α) · length(u, v)

Routing itself is a linear program. A binary variable per edge says whether that road
segment is on the path, flow conservation constraints force a continuous route from source
to target, and the objective minimizes total weight. I vectorized the formulation to keep
it tractable and solved it with GLPK_MI. Gurobi and CBC would have been faster, but
GLPK_MI is open source, which mattered more for a project meant to be reproducible.

## Testing against flat and steep terrain

I picked the two test cities deliberately. Miami sits in the flattest state in the country,
so it verifies the solver without elevation confusing the picture. Harpers Ferry, West
Virginia is the opposite, and it is where any difference should show up.

In Miami, my LP and a plain Dijkstra baseline returned exactly the same route — the right
answer, since with no grade to speak of the energy-optimal path just is the shortest path.
In Harpers Ferry the two found similar paths but disagreed about what they cost: the LP
reported 0.339 kWh against Dijkstra's 0.270 kWh. Dijkstra was not wrong about distance, it
simply has no way to see that climbing costs more. Against Google Maps the distances held
up well, off by about 0.2 miles in Miami and by nothing measurable in Harpers Ferry.

The accuracy came at a real price in runtime:

- Miami — Dijkstra 6.3 s, LP 9.3 s
- Harpers Ferry — Dijkstra 5.5 s, LP 21.7 s

## What I would do differently

I had meant to include charging stations, and I cut the feature. Long-distance routes
pushed runtimes past fifteen minutes, and once I limited the program to the shorter paths
it could actually solve, no route drew more than 10 kWh — so charging stops had stopped
being a decision the model needed to make. Scoping it out was the right call, but it is the
first thing I would add back with a faster solver behind it.

The clearest limitation is scale. The LP grows with the network, so large or sprawling
cities are out of reach at this formulation. Caching road networks and elevation between
runs instead of rebuilding each graph from scratch would help immediately, and a commercial
solver or a heuristic would help more. Beyond that, the model is static: real-time traffic,
wind, temperature, and battery state of charge all affect consumption, and none of them are
in it yet.

## The takeaway

Optimizing for energy rather than distance only changes the answer where the terrain makes
it change — but in those places a distance-only planner is confidently wrong about cost,
and has no way to know it.
