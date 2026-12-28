import React from "react";

import Seo from "../seo";
import ProjectList from "../components/projectList";

const Projects = () => (
	<>
		<Seo
			title="Projects"
			path="/projects/"
			description="Machine learning projects by Hafeel Ahmed: NEAT in C++, an artificial-life simulation with a GPU backend, and evolved neural networks in Unreal Engine 5."
		/>
		<h1>Projects</h1>
		<p className="lead">
			All three train neural networks with evolution, and I wrote the networks
			and the training code without ML libraries.
		</p>
		<ProjectList />
	</>
);

export default Projects;
