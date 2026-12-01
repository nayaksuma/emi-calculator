import React from "react";
import { IndianRupee } from "lucide-react";
import { useEmi } from "../context/EmiContext.js";
import "../components-styles/AmortizationChart.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const compact = new Intl.NumberFormat("en-IN", {
	notation: "compact",
	maximumFractionDigits: 1
});
const formatMoney = (value) => value >= 1e5 ? `₹${compact.format(value)}` : `₹${Math.round(value / 1e3)}k`;
export default function AmortizationChart() {
	const { amount, rate, tenureMonths, result } = useEmi();
	if (!result) return null;
	const monthlyRate = rate / 1200;
	const pointCount = Math.min(25, tenureMonths + 1);
	const points = Array.from({ length: pointCount }, (_, index) => {
		const month = Math.round(tenureMonths * index / (pointCount - 1));
		const balance = month === 0 ? amount : Math.max(0, amount * (1 + monthlyRate) ** month - result.emi * (((1 + monthlyRate) ** month - 1) / monthlyRate));
		const interest = Math.max(0, result.emi * month - (amount - balance));
		return {
			month,
			balance,
			interest
		};
	});
	const W = 620, H = 210, left = 53, right = 14, top = 18, bottom = 34;
	const finalInterest = points.at(-1).interest;
	const maxValue = Math.max(amount, finalInterest);
	const x = (index) => left + index / (points.length - 1) * (W - left - right);
	const y = (value) => top + (1 - value / maxValue) * (H - top - bottom);
	const line = (key) => points.map((point, index) => `${index ? "L" : "M"}${x(index).toFixed(1)},${y(point[key]).toFixed(1)}`).join(" ");
	const years = tenureMonths / 12;
	return /* @__PURE__ */ _jsxs("div", {
		className: "chart-card",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "chart-heading",
				children: [/* @__PURE__ */ _jsxs("div", { children: [
					/* @__PURE__ */ _jsx("span", {
						className: "section-label",
						children: "PAYMENT JOURNEY"
					}),
					/* @__PURE__ */ _jsx("h3", { children: "Watch your balance change" }),
					/* @__PURE__ */ _jsx("p", { children: "Principal falls as interest builds over time." })
				] }), /* @__PURE__ */ _jsxs("span", {
					className: "chart-range",
					children: [/* @__PURE__ */ _jsx(IndianRupee, { size: 13 }), tenureMonths < 12 ? `${tenureMonths} months` : `${years.toLocaleString("en-IN", { maximumFractionDigits: 1 })} years`]
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "chart-legend",
				children: [/* @__PURE__ */ _jsxs("span", { children: [/* @__PURE__ */ _jsx("i", { className: "legend-principal" }), " Remaining principal"] }), /* @__PURE__ */ _jsxs("span", { children: [/* @__PURE__ */ _jsx("i", { className: "legend-interest" }), " Interest paid so far"] })]
			}),
			/* @__PURE__ */ _jsx("div", {
				className: "chart-scroll",
				children: /* @__PURE__ */ _jsxs("svg", {
					className: "line-chart",
					viewBox: `0 0 ${W} ${H}`,
					role: "img",
					"aria-label": `Remaining principal and cumulative interest over ${tenureMonths} months`,
					children: [
						[
							0,
							.25,
							.5,
							.75,
							1
						].map((tick) => /* @__PURE__ */ _jsxs("g", { children: [/* @__PURE__ */ _jsx("line", {
							x1: left,
							x2: W - right,
							y1: y(maxValue * tick),
							y2: y(maxValue * tick),
							className: "grid-line"
						}), /* @__PURE__ */ _jsx("text", {
							x: left - 9,
							y: y(maxValue * tick) + 3,
							className: "axis-label",
							textAnchor: "end",
							children: tick === 0 ? "0" : formatMoney(maxValue * tick)
						})] }, tick)),
						/* @__PURE__ */ _jsx("path", {
							d: line("balance"),
							className: "chart-line principal-line"
						}),
						/* @__PURE__ */ _jsx("path", {
							d: line("interest"),
							className: "chart-line interest-line"
						}),
						points.map((point, index) => index % 4 === 0 || index === points.length - 1 ? /* @__PURE__ */ _jsxs("g", { children: [
							/* @__PURE__ */ _jsx("circle", {
								cx: x(index),
								cy: y(point.balance),
								r: "3",
								className: "point principal-point"
							}),
							/* @__PURE__ */ _jsx("circle", {
								cx: x(index),
								cy: y(point.interest),
								r: "3",
								className: "point interest-point"
							}),
							/* @__PURE__ */ _jsx("text", {
								x: x(index),
								y: H - 8,
								className: "axis-label",
								textAnchor: "middle",
								children: tenureMonths < 24 ? `${point.month}m` : `${Math.round(point.month / 12)}y`
							})
						] }, index) : null)
					]
				})
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "chart-insight",
				children: [/* @__PURE__ */ _jsx("span", { className: "insight-dot" }), /* @__PURE__ */ _jsxs("span", { children: [
					"Halfway through, your estimated balance is ",
					/* @__PURE__ */ _jsx("strong", { children: formatMoney(points[Math.floor((points.length - 1) / 2)].balance) }),
					"."
				] })]
			})
		]
	});
}
