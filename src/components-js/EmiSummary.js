import React from "react";
import { CircleHelp, IndianRupee, Wallet } from "lucide-react";
import { useEmi } from "../context/EmiContext.js";
import "../components-styles/EmiSummary.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const money = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
const compact = (n) => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : money.format(n);
export default function EmiSummary() {
	const { amount, tenureMonths, result, errors, valid } = useEmi();
	const principalShare = result?.principalShare || 0;
	return /* @__PURE__ */ _jsxs("div", {
		className: "results-panel",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "result-top",
				children: [/* @__PURE__ */ _jsxs("div", { children: [
					/* @__PURE__ */ _jsx("span", {
						className: "result-kicker",
						children: "ESTIMATED MONTHLY EMI"
					}),
					/* @__PURE__ */ _jsx("h3", { children: result ? money.format(Math.round(result.emi)) : "—" }),
					/* @__PURE__ */ _jsx("p", { children: result ? `${result.months.toLocaleString("en-IN")} monthly instalments` : "Check the details you entered" })
				] }), /* @__PURE__ */ _jsx("div", {
					className: "result-stamp",
					children: /* @__PURE__ */ _jsx(IndianRupee, { size: 23 })
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "breakdown",
				children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "breakdown-heading",
						children: [/* @__PURE__ */ _jsx("span", { children: "Repayment breakdown" }), /* @__PURE__ */ _jsx("span", { children: tenureMonths >= 12 ? `${(tenureMonths / 12).toLocaleString("en-IN", { maximumFractionDigits: 1 })} years` : `${tenureMonths} months` })]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "stacked-bar",
						role: "img",
						"aria-label": result ? `Principal ${Math.round(principalShare)} percent; interest ${Math.round(100 - principalShare)} percent` : "Repayment breakdown unavailable",
						children: [/* @__PURE__ */ _jsx("div", {
							className: "principal-bar",
							style: { width: valid ? `${principalShare}%` : "0%" }
						}), /* @__PURE__ */ _jsx("div", { className: "interest-bar" })]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "legend",
						children: [/* @__PURE__ */ _jsxs("div", { children: [
							/* @__PURE__ */ _jsx("i", { className: "legend-dot principal-dot" }),
							/* @__PURE__ */ _jsx("span", { children: "Principal" }),
							/* @__PURE__ */ _jsx("strong", { children: result ? compact(amount) : "—" })
						] }), /* @__PURE__ */ _jsxs("div", { children: [
							/* @__PURE__ */ _jsx("i", { className: "legend-dot interest-dot" }),
							/* @__PURE__ */ _jsx("span", { children: "Total interest" }),
							/* @__PURE__ */ _jsx("strong", { children: result ? compact(result.interest) : "—" })
						] })]
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "total-row",
				children: [/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("span", {
					className: "total-icon",
					children: /* @__PURE__ */ _jsx(Wallet, { size: 16 })
				}), /* @__PURE__ */ _jsx("span", { children: "Total amount payable" })] }), /* @__PURE__ */ _jsx("strong", { children: result ? money.format(Math.round(result.total)) : "—" })]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "result-note",
				children: [/* @__PURE__ */ _jsx(CircleHelp, { size: 14 }), /* @__PURE__ */ _jsx("span", { children: "Your lender may include fees or use a different rate. This is a planning estimate." })]
			})
		]
	});
}
