import "./App.css";
import ProfileIcon from "./assets/ProfileIcon.jpg";
import { useState } from "react"

type ReportKind = "bug" | "feature";
type Priority = "new" | "urgent" | "high" | "medium" | "low"
type Filter = "all" | "open" | "completed"

type Report = {
	id: string
	text: string
	kind : ReportKind
	priority: Priority
	complete: boolean
};

const initialReports: Report[] = [
	{ id: "1", text: "Navigation link is broken", kind: "bug", priority: "high", complete: true },
	{ id: "2", text: "Add dark mode", kind: "feature", priority: "medium", complete: false },
	{ id: "3", text: "Testing", kind: "feature", priority: "low", complete: false }
]

const priorityOrder: Record<Priority, number> = {
	"new": 0,
	"urgent": 1,
	"high": 2,
	"medium": 3,
	"low": 4,
}

function App() {
	const [reports, setReports] = useState<Report[]>(initialReports)
	const [filter, setFilter] = useState<Filter>("all")
	const [newReportText, setNewReportText] = useState<string>("")
	const [newReportKind, setNewReportKind] = useState<ReportKind>("bug")

	/* const sampleReport: Report = {
		id: "1",
		text: "Navigation link is broken",
		kind: "bug",
		priority: "high"
	}; */

	function addReport() {
		const text = newReportText.trim();
		if (text.length === 0) { return; }

		const newReport: Report = {
			id: crypto.randomUUID(),
			text: text,
			kind: newReportKind,
			priority: "new",
			complete: false
		}

		setReports([...reports, newReport]);
		setNewReportText("");
		setNewReportKind("bug");
	}

	function updateReportPriority(id: string, priority: Priority) {
		const newReports = reports.map((report) => (report.id === id) ? { ...report, priority } : report)
		const sortedReports = [...newReports].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
		setReports(sortedReports)
	}

	function formatReport(report: Report) {
		return (
			<li key = { report.id }>
				<div style = {{ display: "flex", alignItems: "center" }}>
					<input type = "checkbox" checked = { report.complete } readOnly></input>

					<p>{ report.text } ({ report.kind })</p>
							
					<select value = { report.priority } onChange = {(event) => updateReportPriority(report.id, event.target.value as Priority) }>
						<option value = "new">New</option>
						<option value = "urgent">Urgent</option>
						<option value = "high">High</option>
						<option value = "medium">Medium</option>
						<option value = "low">Low</option>
					</select>
				</div>
			</li>
		)
	}

	return (
		<main>
			<header>
      			<h1>Hi! I'm Henry Tan</h1>
      			<h2>Majoring in B.S. Computer Science and B.S. Mechanical Engineering</h2>
			</header>
  
			<section>
				<p>I am a dual-citizen of Australia and the United States, I have a background in dental technician work, and I have a great fondness for raccoons as like me, they too have dark circles constantly surrounding their eyes. </p>
      				<br></br>
				<p>To clarify: my name is Henry Tan, my rank is 'Tactical Trash Panda', my id-number is 127.0.0.1, and my lightsaber color is plaid.</p>
					<br></br>
				<p>This site will serve as a record of my individual tasks for COMP 451.</p>
					<br></br>
				<img src = { ProfileIcon } alt = "A Happy Raccoon"/>
			</section>

			<section className = "report-board">
				<h2>Bugs & Feature Requests</h2>

				<select value = { filter } onChange = { (event) => setFilter(event.target.value as Filter) }>
					<option value = "all">All</option>
					<option value = "open">Open</option>
					<option value = "completed">Completed</option>
				</select>

				<ul>
					{ reports.map((report) => {
						if (filter === "open") { if (report.complete === false) { return formatReport(report) } }
						else if (filter === "completed") { if (report.complete === true) { return formatReport(report) } }
						else { return formatReport(report) }
					}) }
				</ul>
			</section>

			<input 
				type = "text"
				value = { newReportText }
				onChange = { (event) => setNewReportText(event.target.value) }
				placeholder = "Describe your issue..."
				aria-label = "New bug report"
			/>

			<select value = { newReportKind } onChange = { (event) => setNewReportKind(event.target.value as ReportKind) }>
				<option value = "bug">Bug</option>
				<option value = "feature">Feature</option>
			</select>

			<button type = "button" onClick = { addReport }>Add Bug</button>
    	</main>
  	);
};

export default App