For my ECE 4800 final project, I built a route planner that optimizes for energy instead of distance, and then measured how much that choice actually changes the answer.

## Why distance is the wrong objective

Most routing software answers one question, which is what the shortest way there is. For an electric vehicle that is the wrong question. A short route over a ridge can cost more energy than a longer route around it, and a downhill stretch can return energy through regenerative braking. The useful objective is energy, not length.

## Finding out what drives energy use

I started with the Electric Vehicle Trip Energy Consumption Dataset to decide which variables were worth modeling. Distance correlated with energy consumption at 0.92 and speed at 0.02, so I dropped speed from the model entirely. The dataset also gave me a baseline consumption rate of 0.38182 kWh per mile.

The flat correlation on everything except distance was itself informative. I checked the latitude and longitude and found that the trips were all recorded in Shanghai, which is very flat. The dataset had not shown me that terrain does not matter. It had shown me that terrain was never varied. That sent me to Liu et al. (2017) on road gradient, and made elevation the variable worth adding.

## Building the model

I pulled road networks from OpenStreetMap through OSMnx as a directed graph, then queried the Open-Meteo Elevation API for the elevation at every node. The difference in elevation across each edge gives that segment its road grade, and a piecewise function converts grade into an energy adjustment, ranging from −0.332 kWh/mi on steep descents where braking recovers energy to +0.552 kWh/mi on the steepest climbs.

Each edge carries a weight that blends the two objectives, with a trade-off parameter α that I set to 0.5 so that energy and distance count equally:

> w = α · energy_cost(u, v) + (1 − α) · length(u, v)

Routing is formulated as a linear program. A binary variable per edge says whether that road segment is on the path, flow conservation constraints force a continuous route from source to target, and the objective minimizes total weight. I vectorized the formulation to keep it tractable and solved it with GLPK_MI. Gurobi and CBC would have been faster, but GLPK_MI is open source, which mattered more for a project meant to be reproducible.

## Testing against flat and steep terrain

I chose the two test cities deliberately. Miami is in the flattest state in the country, so it verifies the solver without elevation confusing the result. Harpers Ferry, West Virginia is the opposite, and is where a difference should appear if there is one.

In Miami, my LP and a Dijkstra baseline returned exactly the same route, which is the correct result. With no grade to speak of, the energy-optimal path is the shortest path. In Harpers Ferry the two found similar paths but disagreed about what they cost, with the LP reporting 0.339 kWh against Dijkstra's 0.270 kWh. Dijkstra is not wrong about distance. It has no way to see that climbing costs more. Against Google Maps, the distances were off by about 0.2 miles in Miami and by nothing measurable in Harpers Ferry.

The accuracy cost runtime:

- Miami: Dijkstra 6.3 s, LP 9.3 s
- Harpers Ferry: Dijkstra 5.5 s, LP 21.7 s

## What I cut and what I would change

I had planned to include charging stations and I cut the feature. Long-distance routes pushed runtimes past fifteen minutes, and once I limited the program to the shorter paths it could actually solve, no route drew more than 10 kWh, so a charging stop was no longer a decision the model needed to make. Cutting it was the right call for the scope, but it is the first thing I would add back with a faster solver behind it.

The clearest limitation is scale. The LP grows with the network, so large or sprawling cities are out of reach at this formulation. Caching road networks and elevation between runs instead of rebuilding each graph from scratch would help immediately, and a commercial solver or a heuristic would help more. The model is also static. Real-time traffic, wind, temperature, and battery state of charge all affect consumption, and none of them are in it.

## What I took away

Optimizing for energy rather than distance only changes the answer where the terrain makes it change. In those places, though, a distance-only planner is confidently wrong about cost and has no way to know it. The result that taught me the most was the Shanghai one, because a correlation of 0.02 looked like an answer about the world when it was really an answer about the dataset.
