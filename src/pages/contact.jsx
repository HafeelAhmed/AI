import React from "react";

import Seo from "../seo";
import { PERSON } from "../data/person";

const Contact = () => (
	<>
		<Seo
			title="Contact"
			path="/contact/"
			description="Contact Hafeel Ahmed about AI/ML engineering roles in Dubai and the UAE."
		/>
		<h1>Contact</h1>
		<p className="lead">
			I'm looking for an AI/ML engineering role, and I'm based in Dubai. Email is
			the quickest way to reach me.
		</p>
		<dl>
			<div>
				<dt>Email</dt>
				<dd>
					<a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
				</dd>
			</div>
			<div>
				<dt>LinkedIn</dt>
				<dd>
					<a href={PERSON.linkedin}>linkedin.com/in/hafeel-ahmed-43a611243</a>
				</dd>
			</div>
			<div>
				<dt>GitHub</dt>
				<dd>
					<a href={PERSON.github}>github.com/HafeelAhmed</a>
				</dd>
			</div>
			{PERSON.resume && (
				<div>
					<dt>Resume</dt>
					<dd>
						<a href={PERSON.resume} download>
							Download the PDF
						</a>
					</dd>
				</div>
			)}
		</dl>
	</>
);

export default Contact;
