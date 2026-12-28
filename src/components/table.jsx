import React from "react";

// `label` names the table for screen readers and the scroll area.
const Table = ({ label, head, rows }) => (
	<div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
		<table>
			<thead>
				<tr>
					{head.map((h) => (
						<th key={h} scope="col">
							{h}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{rows.map((row) => (
					<tr key={row.join()}>
						{row.map((cell, i) => (
							<td key={head[i]} data-label={head[i]}>{cell}</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	</div>
);

export default Table;
