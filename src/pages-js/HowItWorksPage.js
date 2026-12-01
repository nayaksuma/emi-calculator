import React from "react";
import { ArrowRight, Calculator, CircleHelp, IndianRupee, Percent, ShieldCheck, Timer } from "lucide-react";
import "../pages-styles/HowItWorksPage.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function HowItWorksPage({ navigate }) {
	return /* @__PURE__ */ _jsxs("div", {
		className: "content-page",
		children: [
			/* @__PURE__ */ _jsxs("section", {
				className: "page-hero",
				children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "eyebrow",
						children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " THE SIMPLE VERSION"]
					}),
					/* @__PURE__ */ _jsxs("h1", { children: [
						"Understand the numbers",
						/* @__PURE__ */ _jsx("br", {}),
						/* @__PURE__ */ _jsx("span", { children: "behind your EMI." })
					] }),
					/* @__PURE__ */ _jsx("p", { children: "A few clear inputs can help you see what a home loan may look like month to month." }),
					/* @__PURE__ */ _jsxs("div", {
						className: "hero-badge",
						children: [/* @__PURE__ */ _jsx(ShieldCheck, { size: 16 }), " A transparent estimate, step by step"]
					})
				]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "steps-section",
				children: [/* @__PURE__ */ _jsx("div", {
					className: "section-heading",
					children: /* @__PURE__ */ _jsxs("div", { children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "eyebrow small",
							children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " THREE THINGS TO KNOW"]
						}),
						/* @__PURE__ */ _jsx("h2", { children: "From loan amount to monthly plan" }),
						/* @__PURE__ */ _jsx("p", { children: "Here is what the calculator does with the details you enter." })
					] })
				}), /* @__PURE__ */ _jsxs("div", {
					className: "steps-grid",
					children: [
						/* @__PURE__ */ _jsxs("article", {
							className: "step-card",
							children: [
								/* @__PURE__ */ _jsx("span", {
									className: "step-number",
									children: "01"
								}),
								/* @__PURE__ */ _jsx("span", {
									className: "step-icon",
									children: /* @__PURE__ */ _jsx(IndianRupee, {})
								}),
								/* @__PURE__ */ _jsx("h3", { children: "Start with the principal" }),
								/* @__PURE__ */ _jsx("p", { children: "This is the amount you plan to borrow. A larger loan usually means a larger monthly payment and more interest over time." }),
								/* @__PURE__ */ _jsxs("div", {
									className: "step-example",
									children: ["Example ", /* @__PURE__ */ _jsx("strong", { children: "₹25,00,000" })]
								})
							]
						}),
						/* @__PURE__ */ _jsxs("article", {
							className: "step-card",
							children: [
								/* @__PURE__ */ _jsx("span", {
									className: "step-number",
									children: "02"
								}),
								/* @__PURE__ */ _jsx("span", {
									className: "step-icon",
									children: /* @__PURE__ */ _jsx(Percent, {})
								}),
								/* @__PURE__ */ _jsx("h3", { children: "Add the interest rate" }),
								/* @__PURE__ */ _jsx("p", { children: "The annual rate is converted to a monthly rate. The estimate assumes it stays constant for the full repayment period." }),
								/* @__PURE__ */ _jsxs("div", {
									className: "step-example",
									children: ["Example ", /* @__PURE__ */ _jsx("strong", { children: "8.5% per year" })]
								})
							]
						}),
						/* @__PURE__ */ _jsxs("article", {
							className: "step-card",
							children: [
								/* @__PURE__ */ _jsx("span", {
									className: "step-number",
									children: "03"
								}),
								/* @__PURE__ */ _jsx("span", {
									className: "step-icon",
									children: /* @__PURE__ */ _jsx(Timer, {})
								}),
								/* @__PURE__ */ _jsx("h3", { children: "Choose the tenure" }),
								/* @__PURE__ */ _jsx("p", { children: "The loan is divided into equal monthly instalments. A longer tenure can reduce each EMI but often increases total interest." }),
								/* @__PURE__ */ _jsxs("div", {
									className: "step-example",
									children: ["Example ", /* @__PURE__ */ _jsx("strong", { children: "20 years · 240 EMIs" })]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "formula-panel",
				children: [/* @__PURE__ */ _jsxs("div", {
					className: "formula-copy",
					children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "eyebrow small",
							children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " THE MATH, MADE CLEAR"]
						}),
						/* @__PURE__ */ _jsxs("h2", { children: [
							"One formula.",
							/* @__PURE__ */ _jsx("br", {}),
							"A more useful picture."
						] }),
						/* @__PURE__ */ _jsx("p", { children: "Each EMI covers both interest and some of the amount borrowed. Early payments contain more interest; later payments reduce more principal." }),
						/* @__PURE__ */ _jsxs("a", {
							href: "/calculators",
							onClick: navigate("/calculators"),
							className: "text-link",
							children: ["Try your own numbers ", /* @__PURE__ */ _jsx(ArrowRight, { size: 16 })]
						})
					]
				}), /* @__PURE__ */ _jsxs("div", {
					className: "formula-card",
					children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "formula-title",
							children: [/* @__PURE__ */ _jsx(Calculator, { size: 17 }), " Monthly EMI formula"]
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: "formula",
							children: [
								/* @__PURE__ */ _jsx("span", { children: "EMI" }),
								/* @__PURE__ */ _jsx("span", { children: "=" }),
								/* @__PURE__ */ _jsxs("span", {
									className: "fraction",
									children: [/* @__PURE__ */ _jsxs("span", { children: ["P × r × (1 + r)", /* @__PURE__ */ _jsx("sup", { children: "n" })] }), /* @__PURE__ */ _jsxs("span", { children: [
										"(1 + r)",
										/* @__PURE__ */ _jsx("sup", { children: "n" }),
										" − 1"
									] })]
								})
							]
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: "formula-defs",
							children: [
								/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("b", { children: "P" }), /* @__PURE__ */ _jsx("span", { children: "Loan principal" })] }),
								/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("b", { children: "r" }), /* @__PURE__ */ _jsx("span", { children: "Monthly interest rate" })] }),
								/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("b", { children: "n" }), /* @__PURE__ */ _jsx("span", { children: "Number of monthly payments" })] })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "notice-card",
				children: [/* @__PURE__ */ _jsx("span", {
					className: "notice-icon",
					children: /* @__PURE__ */ _jsx(CircleHelp, {})
				}), /* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("h3", { children: "A helpful estimate, not a lender quote" }), /* @__PURE__ */ _jsx("p", { children: "Actual offers can vary with your credit profile, lender fees, rate type and other loan terms. Use this to explore; confirm the final details with your lender." })] })]
			}),
			/* @__PURE__ */ _jsxs("section", {
				className: "bottom-cta",
				children: [/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsxs("span", {
					className: "eyebrow small",
					children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " READY WHEN YOU ARE"]
				}), /* @__PURE__ */ _jsx("h2", { children: "See what your numbers say." })] }), /* @__PURE__ */ _jsxs("a", {
					href: "/calculators",
					onClick: navigate("/calculators"),
					className: "cta",
					children: ["Open the calculator ", /* @__PURE__ */ _jsx(ArrowRight, { size: 17 })]
				})]
			})
		]
	});
}
