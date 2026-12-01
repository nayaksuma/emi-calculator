import React from "react";
import { ArrowRight, LockKeyhole, Sparkles } from "lucide-react";
import { useEmi } from "../context/EmiContext.js";
import CalculatorHero from "../components-js/CalculatorHero.js";
import LoanDetailsForm from "../components-js/LoanDetailsForm.js";
import EmiSummary from "../components-js/EmiSummary.js";
import AmortizationChart from "../components-js/AmortizationChart.js";
import "../pages-styles/CalculatorPage.css";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export default function CalculatorPage({ navigate }) {
	const { valid } = useEmi();
	return /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx(CalculatorHero, {}), /* @__PURE__ */ _jsxs("section", {
		className: "calculator-wrap",
		id: "calculator",
		children: [
			/* @__PURE__ */ _jsx("div", {
				className: "section-heading",
				children: /* @__PURE__ */ _jsxs("div", { children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "eyebrow small",
						children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " YOUR PERSONAL ESTIMATE"]
					}),
					/* @__PURE__ */ _jsx("h2", { children: "Home loan calculator" }),
					/* @__PURE__ */ _jsx("p", { children: "Change any detail to see the impact right away." })
				] })
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "calculator-card",
				children: [/* @__PURE__ */ _jsx(LoanDetailsForm, {}), /* @__PURE__ */ _jsx(EmiSummary, {})]
			}),
			valid && /* @__PURE__ */ _jsx(AmortizationChart, {}),
			/* @__PURE__ */ _jsxs("div", {
				className: "below-cards",
				children: [
					/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("span", {
						className: "below-icon",
						children: /* @__PURE__ */ _jsx(Sparkles, { size: 16 })
					}), /* @__PURE__ */ _jsxs("span", { children: [/* @__PURE__ */ _jsx("strong", { children: "See the full picture" }), /* @__PURE__ */ _jsx("small", { children: "EMI, interest and remaining balance, together." })] })] }),
					/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("span", {
						className: "below-icon",
						children: /* @__PURE__ */ _jsx(LockKeyhole, { size: 16 })
					}), /* @__PURE__ */ _jsxs("span", { children: [/* @__PURE__ */ _jsx("strong", { children: "Your numbers stay yours" }), /* @__PURE__ */ _jsx("small", { children: "Calculations happen right here in your browser." })] })] }),
					/* @__PURE__ */ _jsxs("a", {
						href: "/how-it-works",
						onClick: navigate("/how-it-works"),
						children: ["How do we calculate EMI? ", /* @__PURE__ */ _jsx(ArrowRight, { size: 15 })]
					})
				]
			})
		]
	})] });
}
