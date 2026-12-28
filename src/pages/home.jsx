import React from "react";
import { Link } from "react-router-dom";

import Seo, { personJsonLd } from "../seo";
import ProjectList from "../components/projectList";
import Publication from "../components/publication";
import Table from "../components/table";
import { PERSON } from "../data/person";

const RESULTS = [
	["NEAT Creatures", "XOR, 100 runs", "Paper: 32 generations on average", "100 solved, 43.5 generations on average"],
	["NEAT Creatures", "Deceptive maze, 20 seeds", "Fitness-based search: 0 solved", "Novelty search: 7 solved"],
	["Grid Evolution", "Survival, 10 unseen seeds", "Random brains: 386 ticks", "Trained brains: 5,000 ticks (the cap)"],
	["Grid Evolution", "Speed, 8,000 creatures", "One CPU thread: 15 ticks per second", "GPU: 111 ticks per second"],
	["Life Simulator", "Food eaten, 8 unseen seeds", "Random brains: 2,219", "Trained brains: 3,780"],
];

const Home = () => (
	<>
		<Seo
			path="/"
			description="Hafeel Ahmed is a software engineer in Dubai who writes neural networks and neuroevolution algorithms from scratch in C++ and tests them on unseen seeds."
			jsonLd={personJsonLd}
		/>
		<section className="hero">
			<div>
				<h1>I write neural networks from scratch and measure what they learn</h1>
				<p className="lead">
					I'm Hafeel Ahmed, a computer science graduate in Dubai with a
					specialization in AI and machine learning. I'm looking for an
					AI/ML engineering role.
				</p>
				<p className="actions">
					<Link className="button" to="/projects/">
						See the projects
					</Link>
					<a href={PERSON.resume} download>
						Download resume (PDF)
					</a>
				</p>
			</div>
			<figure>
				<img
					src={`${process.env.PUBLIC_URL}/images/champion.svg`}
					width="570"
					height="464"
					alt="An evolved neural network with 12 sensor inputs and a bias on the left, 5 hidden neurons in the middle, and turn and speed outputs on the right"
				/>
				<figcaption>
					A real network from NEAT Creatures: the best hider after 60
					generations of hide and seek. It started with no hidden neurons and
					evolved 5. Green links are positive and red links are negative.
				</figcaption>
			</figure>
		</section>

		<section>
			<h2>Measured results</h2>
			<Table
				label="Measured results"
				head={["Project", "Test", "Compared with", "Result"]}
				rows={RESULTS}
			/>
		</section>

		<section>
			<h2>Projects</h2>
			<ProjectList heading="h3" />
		</section>

		<Publication />
	</>
);

export default Home;
