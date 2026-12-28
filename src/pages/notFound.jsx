import React from "react";
import { Link } from "react-router-dom";

import Seo from "../seo";

const NotFound = () => (
	<>
		<Seo title="Page not found" path="/404/" description="This page does not exist." noindex />
		<h1>Page not found</h1>
		<p>
			There is no page at this address. Go to the <Link to="/">home page</Link>{" "}
			or see the <Link to="/projects/">projects</Link>.
		</p>
	</>
);

export default NotFound;
