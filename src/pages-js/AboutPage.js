import React from "react";
import { ArrowRight, BadgeIndianRupee, Eye, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import "../pages-styles/AboutPage.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function AboutPage({ navigate }) {
	return /* @__PURE__ */ _jsxs("div", {
		className: "content-page",
		children: [
			/* @__PURE__ */ _jsxs("section", {
				className: "page-hero about-hero",
				children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "eyebrow",
						children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " A TOOL BUILT AROUND YOU"]
					}),
					/* @__PURE__ */ _jsxs("h1", { children: [
						"Money decisions feel",
						/* @__PURE__ */ _jsx("br", {}),
						/* @__PURE__ */ _jsx("span", { children: "better with clarity." })
					] }),
					/* @__PURE__ */ _jsx("p", { children: "This is a simple, independent calculator to help you explore home loan repayments at your own pace." }),
					/* @__PURE__ */ _jsx("div", {
						className: "about-mark",
						children: /* @__PURE__ */ _jsx(BadgeIndianRupee, { size: 36 })
					})
				]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "about-intro",
				children: [/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsxs("div", {
					className: "eyebrow small",
					children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " WHY WE MADE THIS"]
				}), /* @__PURE__ */ _jsxs("h2", { children: [
					"Big decisions deserve",
					/* @__PURE__ */ _jsx("br", {}),
					"plain answers."
				] })] }), /* @__PURE__ */ _jsx("p", { children: "A home loan is a big commitment. Before you speak with a lender, it helps to understand how the amount, rate and repayment period shape your monthly payment. The calculator makes those trade-offs easier to see, without jargon or pressure." })]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "values-grid",
				children: [
					/* @__PURE__ */ _jsxs("article", { children: [
						/* @__PURE__ */ _jsx("span", {
							className: "value-icon",
							children: /* @__PURE__ */ _jsx(Eye, {})
						}),
						/* @__PURE__ */ _jsx("h3", { children: "Clear by default" }),
						/* @__PURE__ */ _jsx("p", { children: "See your estimated EMI, total interest and repayment breakdown together, in plain language." })
					] }),
					/* @__PURE__ */ _jsxs("article", { children: [
						/* @__PURE__ */ _jsx("span", {
							className: "value-icon",
							children: /* @__PURE__ */ _jsx(ShieldCheck, {})
						}),
						/* @__PURE__ */ _jsx("h3", { children: "Private by design" }),
						/* @__PURE__ */ _jsx("p", { children: "Your calculations happen in your browser. Your loan figures are not sent to a server or stored." })
					] }),
					/* @__PURE__ */ _jsxs("article", { children: [
						/* @__PURE__ */ _jsx("span", {
							className: "value-icon",
							children: /* @__PURE__ */ _jsx(HeartHandshake, {})
						}),
						/* @__PURE__ */ _jsx("h3", { children: "Here to help you plan" }),
						/* @__PURE__ */ _jsx("p", { children: "This tool is free to use and does not make lending decisions or promise loan approval." })
					] })
				]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "about-note",
				children: [/* @__PURE__ */ _jsx(Sparkles, { size: 20 }), /* @__PURE__ */ _jsxs("p", { children: [/* @__PURE__ */ _jsx("strong", { children: "Independent sample project." }), " This is an original demonstration app built for an interview task. It is not affiliated with a bank, lender or financial-services company, and does not provide financial advice."] })]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "bottom-cta",
				children: [/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsxs("span", {
					className: "eyebrow small",
					children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " YOUR NEXT STEP"]
				}), /* @__PURE__ */ _jsx("h2", { children: "Start with a simple estimate." })] }), /* @__PURE__ */ _jsxs("a", {
					href: "/calculators",
					onClick: navigate("/calculators"),
					className: "cta",
					children: ["Calculate your EMI ", /* @__PURE__ */ _jsx(ArrowRight, { size: 17 })]
				})]
			})
		]
	});
}
