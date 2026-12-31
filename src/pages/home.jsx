import React from "react";
import { Link } from "react-router-dom";

import Seo, { personJsonLd } from "../seo";
import ProjectList from "../components/projectList";
import Publication from "../components/publication";
import Table from "../components/table";
import { PERSON } from "../data/person";

const RESULTS = [
	["UAE Labour Law Assistant", "30 answerable questions, automatic score", "Keyword search: 21 correct", "Embedding search: 25 correct"],
	["Invoice-Checking Agent", "35 letters in a new layout", "Fixed rules: 8 right decisions", "Agent: 33 right decisions"],
	["Arabic Message Classifier", "Saudi dialect, not in training", "Baseline: 0.726 macro F1", "Fine-tuned model: 0.755 macro F1"],
	["Construction Safety Detector", "Bare heads found, box by box, 258 real photos", "Baseline: 5%", "Detector: 63% (its page marks 59% of the people)"],
	["NEAT Creatures", "Deceptive maze, 20 seeds", "Fitness-based search: 0 solved", "Novelty search: 7 solved"],
	["Grid Evolution", "Survival, 10 unseen seeds", "Random brains: 386 ticks", "Trained brains: 5,000 ticks (the cap)"],
	["Life Simulator", "Food eaten, 8 unseen seeds", "Random brains: 2,219", "Trained brains: 3,780"],
	["Matching Engine (not AI)", "Mean time per command", "std::map version: 94.4 ns", "This version: 12.5 ns"],
];

const Home = () => (
	<>
		<Seo
			path="/"
			description="Hafeel Ahmed is a software engineer in Dubai with AI projects from Arabic language tools to neural networks trained by evolution, each with measured results."
			jsonLd={personJsonLd}
		/>
		<section className="hero">
			<div>
				<h1>AI projects with measured results</h1>
				<p className="lead">
					I'm Hafeel Ahmed, a computer science graduate in Dubai with a
					specialization in AI and machine learning. I'm looking for an
					AI/ML engineering role.
				</p>
				<p className="actions">
					<Link className="button" to="/projects/">
						See the projects
					</Link>
					{PERSON.resume && (
						<a href={PERSON.resume} download>
							Download resume (PDF)
						</a>
					)}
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
				label="Measured results by project"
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
