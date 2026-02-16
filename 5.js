// Data for the bar chart
const data = [
	{label: "Jan", value: 70 },
	{label: "Feb", value: 45 },
	{label: "Mar", value: 90 },
	{label: "Apr", value: 40 },
	{label: "May", value: 60 }
];

const chart =
document.getElementById("chart");

// creat bars
data.for Each(item => {
	const bar =
	document.getElementById("div");
	bar.classList.add("bar");

	//set height (value in %)
	bar.style.height = item.value +
	"%";

	const label =
	document.createElementById("span");
	label.textContent = item.label;

	bar.appendChild(label);
	chart.appendChild(bar);
	
});