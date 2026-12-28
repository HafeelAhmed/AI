const IMG = `${process.env.PUBLIC_URL}/images`;
const VIDEO = `${process.env.PUBLIC_URL}/videos`;

// Each entry builds one page (pages/project.jsx) and one row in the project list.
export const PROJECTS = [
	{
		slug: "neat-creatures",
		title: "NEAT Creatures",
		status: "In progress, started December 2026",
		summary:
			"NEAT written in C++17 from the original paper. Evolution decides how many neurons a network has and how they connect.",
		headline: "Solves XOR in 100 of 100 runs",
		tech: ["C++17", "NEAT and rtNEAT", "Novelty search", "HyperNEAT", "Dear ImGui", "ImPlot", "OpenGL 3"],
		image: {
			src: `${IMG}/neat-creatures-ecosystem.webp`,
			width: 1500,
			height: 900,
		},
		video: {
			src: `${VIDEO}/neat-creatures.mp4`,
			width: 1280,
			height: 768,
			caption: "The ecosystem after 300,000 ticks, then one hide-and-seek match between the latest champions.",
		},
		problem: [
			"In my earlier simulations the brain had a fixed shape, and evolution only changed the weights. I had to choose the number of neurons before I knew what the task needed.",
			"NEAT (NeuroEvolution of Augmenting Topologies) evolves the shape as well. I wanted to write it from the paper, check it against the published numbers, and see what makes a brain grow.",
		],
		approach: [
			"I wrote the core first, with no ML libraries, and tested it on XOR, the benchmark from the original paper. Then I moved to harder settings: a maze that misleads ordinary fitness scores, a predator and prey ecosystem, a HyperNEAT vision task, and hide and seek between two evolving teams.",
			"Each experiment runs without a window from the command line with fixed seeds, so I can repeat any result.",
		],
		how: [
			["Growing networks", "Every network starts as inputs wired straight to outputs. Mutation adds neurons and connections, and selection keeps the ones that help."],
			["Crossover", "Each new connection gets an innovation number, which lets two networks with different shapes line up their genes and have a child."],
			["Species", "Similar networks compete with each other first, so a new structure has time to improve."],
			["Ecosystem", "Prey and predators evolve at the same time with rtNEAT. There are no generations: every few ticks a weak creature is replaced by the child of two good parents."],
			["Novelty search", "In the maze, a network can be rewarded for ending somewhere new instead of for getting closer to the goal."],
		],
		results: {
			head: ["Test", "Setup", "Result"],
			rows: [
				["XOR", "100 runs", "100 solved, 43.5 generations on average (the paper reports 32)"],
				["Deceptive maze", "20 seeds, 300 generations", "Novelty search solved 7, fitness-based search solved 0"],
				["Deceptive maze", "10 seeds, 1,000 generations", "Novelty search solved 3, fitness-based search solved 2"],
				["Ecosystem brain size", "2 seeds, 100,000 ticks", "11.9 hidden neurons on average with predators, 4.8 without"],
				["HyperNEAT vision task", "10 seeds, 150 generations", "4 runs solved all 75 trials, 6 reached at least 95%"],
				["Hide and seek", "3 seeds, 300 generations", "Seekers improved on the first champion in 2 runs, hiders in 1"],
			],
		},
		resultsNote: "The core and the experiments are covered by 38 unit tests.",
		limitations: [
			"Novelty search does much worse here than in the original paper, which solved the hard maze in 39 of 40 runs with up to 250,000 evaluations. My 300-generation runs use 45,000 and my 1,000-generation runs use 150,000. More time barely helped, and I haven't found the cause yet.",
			"The brain-size result comes from only 2 seeds. Bigger brains also didn't mean more food: prey ate slightly less when predators were around.",
			"Hide and seek improves, but the results vary a lot between seeds.",
			"The source code isn't public yet.",
		],
		gallery: [
			{
				src: `${IMG}/neat-creatures-hide-and-seek.webp`,
				alt: "Hide-and-seek replay showing the seeker's view cone, the hider and the hider's network",
				width: 1500,
				height: 900,
				caption: "Hide and seek, generation 284. The seeker (red) has found the hider (green).",
			},
		],
	},
	{
		slug: "grid-evolution",
		title: "Grid Evolution",
		status: "November 2026",
		summary:
			"An artificial-life simulation in C++17. Creatures with small neural networks learn to find food, fight and survive through mutation and selection.",
		headline: "5,000 ticks survived on unseen seeds, against 386 for random brains",
		tech: ["C++17", "Neuroevolution", "OpenCL", "raylib"],
		image: {
			src: `${IMG}/grid-evolution-trained.webp`,
			width: 1280,
			height: 800,
		},
		video: {
			src: `${VIDEO}/grid-evolution.mp4`,
			width: 1280,
			height: 800,
			caption: "A trained population (generation 877) running from tick 0. Circles are creatures, green squares are food and orange diamonds are Destroyers.",
		},
		code: "https://github.com/HafeelAhmed/grid-evolution",
		problem: [
			"I wanted to know whether creatures could learn to stay alive if nobody scripted their behaviour. Each one gets a small neural network, an energy budget and a view of the cells around it.",
			"The first versions barely learned anything, so most of the work went into finding out why.",
		],
		approach: [
			"I used neuroevolution because it only needs a score at the end of a life. That let me write the network and its forward pass from scratch, without ML libraries.",
			"To find out why training stalled, I logged every action. Most \"idle\" ticks turned out to be failed actions, such as walking into a wall or into food. I made walking into food eat it, made idling cost energy, and started each episode from the 10 best brains instead of one.",
			"I also cut the actions from 13 to 7 and tested 12 mutation settings. The original mutation strength of 0.3 scrambled the network, so I settled on 0.05.",
		],
		how: [
			["Brain", "A 123-16-16-8 network reads the 5×5 cells around the creature and picks one action: wait, move, attack or eat."],
			["Selection", "When every creature is dead, the next episode starts from the 10 best distinct brains. 80% of the new creatures get mutated copies and 20% get exact copies."],
			["Batched inference", "All the networks run in one call each tick, on the CPU or through OpenCL on the GPU."],
			["GPU cache", "The first GPU version was slower than the CPU because it uploaded every genome every tick. Now only new genomes are uploaded."],
			["Repeatable runs", "I wrote the random number generator myself, so the same seed and config always replay the same run."],
		],
		results: {
			head: ["Test", "Baseline", "Result"],
			rows: [
				["Survival on 10 unseen seeds", "Random brains: 386 ticks", "Trained brains: 5,000 ticks, the cap, on every seed"],
				["Time spent idle", "Random brains: 73%", "Trained brains: 6%"],
				["Speed with 8,000 creatures", "CPU: 15 ticks per second", "GPU (RX 6600): 111 ticks per second"],
				["Speed with 2,000 creatures", "CPU: 251 ticks per second", "GPU: 715 ticks per second"],
				["Speed in the default world", "CPU: 7,977 ticks per second", "GPU: 2,967 ticks per second"],
			],
		},
		resultsNote:
			"The model took about 5 minutes to train on one CPU core (400 episodes). GPU results match the CPU bit for bit, and 76 unit tests cover the project.",
		limitations: [
			"Trained brains reach the 5,000-tick cap every time, so this test doesn't show how long they could last.",
			"The CPU numbers use a single thread. A multi-threaded CPU version would narrow the gap.",
			"In the small default world the CPU is faster, because of the time it takes to launch and transfer work to the GPU.",
			"The network's shape is fixed. That led me to NEAT Creatures.",
		],
		gallery: [
			{
				src: `${IMG}/grid-evolution-random-start.webp`,
				alt: "Episode 1 with random brains and uneaten food filling the grid",
				width: 1280,
				height: 800,
				caption: "Episode 1 with random brains. Food piles up because nobody eats it.",
			},
			{
				src: `${IMG}/grid-evolution-combat.webp`,
				alt: "Creatures and Destroyers fighting in episode 10",
				width: 1280,
				height: 800,
				caption: "Episode 10. Cyan rings are creatures attacking, red rings are Destroyers attacking, and an X marks a kill.",
			},
		],
	},
	{
		slug: "life-simulator",
		title: "Life Simulator",
		status: "Prototype",
		summary:
			"The Grid Evolution simulation moved into Unreal Engine 5.8, with new brains trained to steer through continuous 3D space instead of a grid.",
		headline: "Trained in about 70 seconds on one CPU core",
		tech: ["C++20", "Unreal Engine 5.8", "Neuroevolution", "CMake"],
		image: {
			src: `${IMG}/life-simulator-start.webp`,
			width: 1600,
			height: 900,
		},
		video: {
			src: `${VIDEO}/life-simulator.mp4`,
			width: 1280,
			height: 720,
			caption: "A trained population, then the camera following the fittest creature. Orange diamonds are Destroyers. The dotted circle and spokes show what its brain can see.",
		},
		problem: [
			"Grid Evolution keeps the simulation separate from the drawing code. I wanted to test that by running it inside a different engine.",
			"I also wanted natural movement. In a grid, creatures jump one cell at a time. Here they have a heading, speed and inertia, so the old sensors and actions no longer fit.",
		],
		approach: [
			"I kept the network code, the evolution and the energy rules, and replaced everything that depended on cells. The network shape changed, so I trained new brains.",
			"With the original energy rules, movement made life too easy: random brains reached the 5,000-tick cap on 4 of 5 seeds, which left nothing for evolution to select. Moving now costs 0.5 energy per metre, and random brains die out again.",
		],
		how: [
			["Senses", "Each creature sees 8 slices around its body. Each slice reports the nearest food, creature, Destroyer and wall, and the energy of the nearest body."],
			["Brain", "A 44-16-16-4 network outputs turn, throttle, attack and consume, and all four can apply in the same tick."],
			["One simulation, two builds", "The same source files compile into the Unreal game and into a standalone trainer. The simulation never includes an Unreal header."],
			["Training", "The trainer runs about 11,500 ticks per second on one CPU core. The brain the game loads took 400 episodes."],
		],
		results: {
			head: ["Test on 8 unseen seeds", "Random brains", "Trained brains"],
			rows: [
				["Ticks survived (cap 3,000)", "2,519", "3,000 on every seed"],
				["Food eaten", "2,219", "3,780"],
				["Time idle", "20.2%", "0.2%"],
			],
		},
		resultsNote: "52 unit tests cover the simulation.",
		limitations: [
			"Random brains already last 2,519 of 3,000 ticks, so survival time says little here. Food eaten and idle time separate the two better.",
			"Trained brains reach the cap on every seed, so their real limit is unknown.",
			"It's a prototype, and the source code isn't public.",
		],
		gallery: [
			{
				src: `${IMG}/life-simulator-follow.webp`,
				alt: "The inspector following the fittest creature and showing its live turn and throttle outputs",
				width: 1600,
				height: 900,
				caption: "Following the fittest creature. \"Brain says\" shows the network's live turn and throttle.",
			},
			{
				src: `${IMG}/life-simulator-training.webp`,
				alt: "The game at maximum speed after 124 episodes, with a best-fitness chart on the right",
				width: 1600,
				height: 900,
				caption: "Training inside the game at maximum speed: 124 episodes in about a minute and a half.",
			},
		],
	},
];
