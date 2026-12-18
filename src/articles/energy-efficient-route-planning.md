For my ECE 4800 final project, I built a route planner that optimizes for energy instead of distance, and then measured how much that choice actually changes the answer.

## Why distance is the wrong objective

Most routing software minimizes distance or time, but for an electric vehicle neither is what actually matters. A short route over a ridge can cost more energy than a longer route around it, and a downhill stretch can return energy through regenerative braking, so the objective should be energy.

## Finding out what drives energy use

I started with the Electric Vehicle Trip Energy Consumption Dataset to decide which variables were worth modeling. Distance correlated with energy consumption at 0.92 and speed at 0.02, so I dropped speed from the model entirely. The dataset also gave me a baseline consumption rate of 0.38182 kWh per mile.

A correlation of 0.02 on speed was low enough to be worth checking. I looked at the latitude and longitude and found that the trips were all recorded in Shanghai, which is very flat. The dataset did not show that terrain does not matter; it showed that terrain was never varied. I used Liu et al. (2017) on road gradient instead, and added elevation to the model.

## Building the model

I pulled road networks from OpenStreetMap through OSMnx as a directed graph, then queried the Open-Meteo Elevation API for the elevation at every node. The difference in elevation across each edge gives that segment its road grade, and a piecewise function converts grade into an energy adjustment, ranging from −0.332 kWh/mi on steep descents where braking recovers energy to +0.552 kWh/mi on the steepest climbs.

Each edge carries a weight that blends the two objectives, with a trade-off parameter α that I set to 0.5 so that energy and distance count equally:

> w = α · energy_cost(u, v) + (1 − α) · length(u, v)

Routing is formulated as a linear program, where a binary variable per edge says whether that road segment is on the path, flow conservation constraints force a continuous route from source to target, and the objective minimizes total weight. I vectorized the formulation to keep it tractable and solved it with GLPK_MI. Gurobi and CBC would have been faster, but GLPK_MI is open source, which mattered more for a project meant to be reproducible.

## Testing against flat and steep terrain

I chose the two test cities deliberately: Miami is in the flattest state in the country, so it verifies the solver without elevation affecting the result, and Harpers Ferry, West Virginia is steep, so it is where a difference should appear if there is one.

In Miami, my LP and a Dijkstra baseline returned exactly the same route, which is the correct result, since with no grade the energy-optimal path is the shortest path. In Harpers Ferry the two found similar paths but disagreed on cost, with the LP reporting 0.339 kWh against Dijkstra's 0.270 kWh. Dijkstra is not wrong about distance, it just has no way to account for the cost of climbing. Against Google Maps, the distances were off by about 0.2 miles in Miami and by nothing measurable in Harpers Ferry.

The accuracy cost runtime:

- Miami: Dijkstra 6.3 s, LP 9.3 s
- Harpers Ferry: Dijkstra 5.5 s, LP 21.7 s

## What I cut and what I would change

I had planned to include charging stations and I cut the feature. Long-distance routes pushed runtimes past fifteen minutes, and once I limited the program to the shorter paths it could actually solve, no route drew more than 10 kWh, so a charging stop was no longer a decision the model needed to make. Cutting it was the right call for the scope, but it is the first thing I would add back with a faster solver behind it.

The clearest limitation is scale: the LP grows with the network, so large or sprawling cities are out of reach at this formulation. Caching road networks and elevation between runs instead of rebuilding each graph from scratch would help immediately, and a commercial solver or a heuristic would help more. The model is also static, since real-time traffic, wind, temperature, and battery state of charge all affect consumption and none of them are in it.

## What I took away

Optimizing for energy rather than distance only changes the route where the terrain is steep enough to make it change. Where it does, a distance-only planner reports a cost that is wrong, and nothing in its output indicates that. The Shanghai check was the most useful step in the project: the low correlations described the dataset, not the physics, and taking them at face value would have left elevation out of the model entirely.
