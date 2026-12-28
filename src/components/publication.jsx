import React from "react";

import { PAPER } from "../data/person";

const Publication = () => (
	<section className="publication">
		<h2>Publication</h2>
		<p>
			<a href={PAPER.url}>{PAPER.title}</a>
		</p>
		<p>
			A book chapter I co-authored as a student, about an AI-based clinical
			decision support system for rural healthcare.
		</p>
		<p className="muted">
			{PAPER.authors}. In <cite>{PAPER.book}</cite>. {PAPER.details}.
		</p>
	</section>
);

export default Publication;
