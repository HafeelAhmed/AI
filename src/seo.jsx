import React from "react";
import { Helmet } from "react-helmet";

import { PERSON } from "./data/person";

const SITE_URL = "https://hafeelahmed.github.io/AI";

// `path` ends with a slash, because that is the URL GitHub Pages serves.
const Seo = ({ title, description, path, noindex = false, jsonLd }) => {
	const fullTitle = title
		? `${title} | Hafeel Ahmed, AI/ML`
		: "Hafeel Ahmed | Software Engineer, AI/ML";
	const url = SITE_URL + path;
	const image = `${SITE_URL}/og.jpg`;

	return (
		<Helmet>
			<title>{fullTitle}</title>
			<meta name="description" content={description} />
			{noindex ? (
				<meta name="robots" content="noindex" />
			) : (
				<link rel="canonical" href={url} />
			)}
			<meta property="og:type" content="website" />
			<meta property="og:site_name" content="Hafeel Ahmed" />
			<meta property="og:title" content={fullTitle} />
			<meta property="og:description" content={description} />
			<meta property="og:url" content={url} />
			<meta property="og:image" content={image} />
			<meta name="twitter:card" content="summary_large_image" />
			{jsonLd && (
				<script type="application/ld+json">
					{JSON.stringify(jsonLd)}
				</script>
			)}
		</Helmet>
	);
};

export const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Hafeel Ahmed",
	alternateName: PERSON.name,
	jobTitle: "Software Engineer",
	url: `${SITE_URL}/`,
	address: {
		"@type": "PostalAddress",
		addressLocality: "Dubai",
		addressCountry: "AE",
	},
	knowsAbout: ["Machine Learning", "Neuroevolution", "Neural Networks", "C++", "Python"],
	sameAs: [PERSON.linkedin, PERSON.github],
};

export default Seo;
