import fs from "fs";
import path from "path";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App from "./App";
import { PROJECTS } from "./data/projects";
import { PERSON } from "./data/person";

beforeAll(() => {
	window.scrollTo = () => {};
});

const open = (url) =>
	render(
		<MemoryRouter initialEntries={[url]}>
			<App />
		</MemoryRouter>,
	);

const pages = ["/", "/projects/", "/about/", "/contact/", ...PROJECTS.map((p) => `/projects/${p.slug}/`)];

test.each(pages)("%s renders with one h1 and no broken local files", (url) => {
	const { container } = open(url);
	expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
	expect(screen.queryByText("Page not found")).toBeNull();
	container.querySelectorAll("[src], [poster], a[download]").forEach((el) => {
		["src", "poster", "href"].forEach((attr) => {
			const file = el.getAttribute(attr);
			if (file) expect(fs.existsSync(path.join("public", file))).toBe(true);
		});
	});
});

test.each(["/nope", "/projects/nope/"])("%s shows the not-found page", (url) => {
	open(url);
	expect(screen.getByText("Page not found")).toBeInTheDocument();
});

test.each(PROJECTS.map((p) => p.slug))("%s says who wrote the code, once and low on the page", (slug) => {
	const { container } = open(`/projects/${slug}/`);
	const credit = screen.getByText(
		/^(The concept is mine, and (Claude Code|AI) wrote the code, working|Built with AI coding tools,) under my direction\.$/,
	);
	expect(credit.closest("section")).toHaveTextContent(/^Tech/);
	expect(container.textContent.match(/Claude/g) || []).toHaveLength(credit.textContent.includes("Claude") ? 1 : 0);
});

test.each(["/", "/projects/", "/about/", "/contact/"])("%s doesn't mention the coding tool", (url) => {
	expect(open(url).container).not.toHaveTextContent(/Claude|AI coding/);
});

test.each(PROJECTS.map((p) => [p.slug, p]))("%s links to its code and live demo only if it has them", (slug, p) => {
	open(`/projects/${slug}/`);
	[["Source code on GitHub", p.code], ["Try it live", p.live]].forEach(([name, url]) => {
		const link = screen.queryByRole("link", { name });
		if (url) expect(link).toHaveAttribute("href", url);
		else expect(link).toBeNull();
	});
});

test("the only link to the first portfolio is the intended one", () => {
	const { container } = open("/");
	expect(screen.getByRole("link", { name: "Game Dev portfolio" })).toHaveAttribute("href", PERSON.gamePortfolio);
	const links = [...container.querySelectorAll('[href*="Portfolio"]')];
	links.forEach((a) => expect(a).toHaveAttribute("href", PERSON.gamePortfolio));
});
