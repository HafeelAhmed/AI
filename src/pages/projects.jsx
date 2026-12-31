import React from "react";

import Seo from "../seo";
import ProjectList from "../components/projectList";

const Projects = () => (
	<>
		<Seo
			title="Projects"
			path="/projects/"
			description="AI projects by Hafeel Ahmed: a UAE labour law assistant, an invoice-checking agent, an Arabic text classifier, a construction safety detector and neural networks trained by evolution."
		/>
		<h1>Projects</h1>
		<p className="lead">
			Each page shows what was measured and what doesn't work yet.
		</p>
		<ProjectList />
	</>
);

export default Projects;
