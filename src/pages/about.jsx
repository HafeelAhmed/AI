import React from "react";

import Seo, { personJsonLd } from "../seo";
import Publication from "../components/publication";
import { PERSON } from "../data/person";

const SKILLS = [
	["AI and machine learning", "RAG, LLM agents and tool calling, fine-tuning, embeddings, PyTorch, ONNX Runtime, evaluation on held-out data, NEAT and rtNEAT, evolutionary algorithms"],
	["Languages", "C++17, C++20, Python, JavaScript (ES6+), HTML, CSS, also Java"],
	["Engineering practice", "AI-assisted development, unit testing, debugging, profiling, GPU compute with OpenCL"],
	["Backend and web", "FastAPI, SQLite, WebAssembly, React, Node.js"],
	["Tools", "Git, Unreal Engine 5, raylib, Dear ImGui, ImPlot, Diversion"],
];

const About = () => (
	<>
		<Seo
			title="About"
			path="/about/"
			description="Hafeel Ahmed has a B.Tech in Computer Science with an AI/ML specialization, works in C++, Python and JavaScript, and is based in Dubai."
			jsonLd={personJsonLd}
		/>
		<h1>About me</h1>
		<p className="lead">
			I have a B.Tech in Computer Science and Engineering, specialized in AI and
			machine learning, and I graduated in 2025. I'm based in Dubai.
		</p>
		<p>
			My main language is C++, and I also use Python and JavaScript. In my AI
			projects I choose the topic and set the goals and rules. Each project page
			shows measured results and known limits.
		</p>
		<p>
			My game projects are on my{" "}
			<a href={PERSON.gamePortfolio}>game development portfolio</a>.
		</p>
		{PERSON.resume && (
			<p className="actions">
				<a className="button" href={PERSON.resume} download>
					Download resume (PDF)
				</a>
			</p>
		)}

		<section>
			<h2>Skills</h2>
			<dl>
				{SKILLS.map(([area, list]) => (
					<div key={area}>
						<dt>{area}</dt>
						<dd>{list}</dd>
					</div>
				))}
			</dl>
		</section>

		<section>
			<h2>Experience</h2>
			<h3>Game Developer (Contract), Part of You, TeamSometimesY</h3>
			<p className="muted">June 2026 to present</p>
			<p>
				I maintain and extend Blueprint systems in an Unreal Engine 5 project,
				and I built the team's internal debug menu.
			</p>
			<h3>Game Developer, ARES 2192, Tenderizer Games</h3>
			<p className="muted">January 2026 to September 2026</p>
			<p>
				I built gameplay and networked multiplayer features in Blueprints for a
				racing game, ahead of its Steam release.
			</p>
		</section>

		<Publication />
	</>
);

export default About;
