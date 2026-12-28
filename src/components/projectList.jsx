import React from "react";
import { Link } from "react-router-dom";

import { PROJECTS } from "../data/projects";

const ProjectList = ({ heading: Heading = "h2" }) => (
	<ul className="project-list">
		{PROJECTS.map((p, i) => (
			<li key={p.slug}>
				<img
					src={p.image.src}
					alt=""
					width={p.image.width}
					height={p.image.height}
					loading={i ? "lazy" : "eager"}
				/>
				<div>
					<Heading>
						<Link to={`/projects/${p.slug}/`}>{p.title}</Link>
					</Heading>
					<p>{p.summary}</p>
					<p className="headline">{p.headline}</p>
					<p className="muted">{p.tech.slice(0, 3).join(", ")}</p>
				</div>
			</li>
		))}
	</ul>
);

export default ProjectList;
