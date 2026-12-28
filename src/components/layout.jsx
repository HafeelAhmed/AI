import React, { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

import { PERSON } from "../data/person";

const LINKS = [
	["/", "Home"],
	["/projects/", "Projects"],
	["/about/", "About"],
	["/contact/", "Contact"],
];

const Layout = () => {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return (
		<>
			<a className="skip-link" href="#content">
				Skip to content
			</a>
			<header className="site-header wrap">
				<NavLink to="/" className="site-name" end>
					Hafeel Ahmed
				</NavLink>
				<nav aria-label="Main">
					{LINKS.map(([to, label]) => (
						<NavLink key={to} to={to} end={to === "/"}>
							{label}
						</NavLink>
					))}
					<a
						className="game-button"
						href={PERSON.gamePortfolio}
						aria-label="Game Dev portfolio"
					>
						Game Dev
					</a>
				</nav>
			</header>
			<main id="content" tabIndex={-1} className="wrap">
				<Outlet />
			</main>
			<footer className="site-footer wrap">
				<p>Hafeel Ahmed, Dubai, UAE</p>
				<p>
					<a href={`mailto:${PERSON.email}`}>Email</a>
					<a href={PERSON.github}>GitHub</a>
					<a href={PERSON.linkedin}>LinkedIn</a>
					<a href={PERSON.gamePortfolio}>Game development portfolio</a>
				</p>
			</footer>
		</>
	);
};

export default Layout;
