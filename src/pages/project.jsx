import React from "react";
import { Link, useParams } from "react-router-dom";

import Seo from "../seo";
import Table from "../components/table";
import NotFound from "./notFound";
import { PROJECTS } from "../data/projects";

const Figure = ({ image }) => (
	<figure>
		<img
			src={image.src}
			alt={image.alt}
			width={image.width}
			height={image.height}
			loading="lazy"
			style={{ maxWidth: image.width }}
		/>
		<figcaption>{image.caption}</figcaption>
	</figure>
);

const paragraphs = (list) => list.map((text) => <p key={text}>{text}</p>);

const Project = () => {
	const { slug } = useParams();
	const index = PROJECTS.findIndex((p) => p.slug === slug);
	if (index < 0) return <NotFound />;

	const p = PROJECTS[index];
	const next = PROJECTS[(index + 1) % PROJECTS.length];

	return (
		<article>
			<Seo
				title={p.title}
				path={`/projects/${p.slug}/`}
				description={p.summary}
			/>
			<p className="muted">{p.status}</p>
			<h1>{p.title}</h1>
			<p className="lead">{p.summary}</p>
			{(p.live || p.code) && (
				<p className="actions">
					{p.live && (
						<a className="button" href={p.live}>
							Try it live
						</a>
					)}
					{p.code && (
						<a className={p.live ? undefined : "button"} href={p.code}>
							Source code on GitHub
						</a>
					)}
				</p>
			)}

			{p.video ? (
				<figure>
					<video
						key={p.slug}
						src={p.video.src}
						poster={p.image.src}
						width={p.video.width}
						height={p.video.height}
						aria-label={`${p.title} demo, no sound`}
						controls
						muted
						playsInline
						preload="none"
					/>
					<figcaption>{p.video.caption}</figcaption>
				</figure>
			) : (
				<Figure image={p.demo} />
			)}

			<section>
				<h2>The problem</h2>
				{paragraphs(p.problem)}
			</section>
			<section>
				<h2>Approach</h2>
				{paragraphs(p.approach)}
			</section>
			<section>
				<h2>How it works</h2>
				<dl>
					{p.how.map(([term, text]) => (
						<div key={term}>
							<dt>{term}</dt>
							<dd>{text}</dd>
						</div>
					))}
				</dl>
			</section>
			{p.gallery && (
				<div className="gallery">
					{p.gallery.map((image) => (
						<Figure key={image.src} image={image} />
					))}
				</div>
			)}
			<section>
				<h2>Results</h2>
				<Table label={`${p.title} results`} {...p.results} />
				<p>{p.resultsNote}</p>
			</section>
			<section>
				<h2>Limitations</h2>
				<ul>
					{p.limitations.map((text) => (
						<li key={text}>{text}</li>
					))}
				</ul>
			</section>
			<section>
				<h2>Tech</h2>
				<p>{p.tech.join(", ")}</p>
				<p>{p.credit}</p>
				{p.source && (
					<p>
						<a href={p.source.url}>{p.source.text}</a>
					</p>
				)}
			</section>
			<p>
				Next project:{" "}
				<Link to={`/projects/${next.slug}/`}>{next.title}</Link>
			</p>
		</article>
	);
};

export default Project;
