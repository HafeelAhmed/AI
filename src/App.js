import React from "react";
import { Route, Routes } from "react-router-dom";

import Layout from "./components/layout";
import Home from "./pages/home";
import Projects from "./pages/projects";
import Project from "./pages/project";
import About from "./pages/about";
import Contact from "./pages/contact";
import NotFound from "./pages/notFound";

const App = () => (
	<Routes>
		<Route element={<Layout />}>
			<Route index element={<Home />} />
			<Route path="projects" element={<Projects />} />
			<Route path="projects/:slug" element={<Project />} />
			<Route path="about" element={<About />} />
			<Route path="contact" element={<Contact />} />
			<Route path="*" element={<NotFound />} />
		</Route>
	</Routes>
);

export default App;
