import React from "react";
import { BadgeCheck, ShieldCheck, Wallet } from "lucide-react";
import "../components-styles/CalculatorHero.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function CalculatorHero() {
	return /* @__PURE__ */ _jsxs("section", {
		className: "hero hero-calculator",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "hero-copy",
			children: [
				/* @__PURE__ */ _jsxs("div", {
					className: "eyebrow",
					children: [/* @__PURE__ */ _jsx("span", { className: "eyebrow-line" }), " YOUR NEXT CHAPTER, WELL PLANNED"]
				}),
				/* @__PURE__ */ _jsxs("h1", { children: [
					"A clearer view of",
					/* @__PURE__ */ _jsx("br", {}),
					/* @__PURE__ */ _jsx("span", { children: "home loan repayments." })
				] }),
				/* @__PURE__ */ _jsx("p", { children: "Explore your numbers, understand the trade-offs, and plan at your own pace." }),
				/* @__PURE__ */ _jsxs("div", {
					className: "trust-row",
					children: [
						/* @__PURE__ */ _jsxs("span", { children: [/* @__PURE__ */ _jsx(ShieldCheck, { size: 16 }), " Private by design"] }),
						/* @__PURE__ */ _jsx("i", {}),
						/* @__PURE__ */ _jsxs("span", { children: [/* @__PURE__ */ _jsx(BadgeCheck, { size: 16 }), " Free, instant estimate"] })
					]
				})
			]
		}), /* @__PURE__ */ _jsxs("div", {
			className: "hero-visual",
			children: [
				/* @__PURE__ */ _jsx("div", { className: "hero-glow" }),
				/* @__PURE__ */ _jsxs("div", {
					className: "visual-card",
					children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "visual-card-top",
							children: [/* @__PURE__ */ _jsx("span", {
								className: "visual-house",
								children: /* @__PURE__ */ _jsx(Wallet, { size: 17 })
							}), /* @__PURE__ */ _jsx("span", {
								className: "visual-chip",
								children: "YOUR PLAN"
							})]
						}),
						/* @__PURE__ */ _jsx("span", {
							className: "visual-caption",
							children: "Small steps,"
						}),
						/* @__PURE__ */ _jsxs("strong", { children: ["big possibilities", /* @__PURE__ */ _jsx("span", { children: "." })] }),
						/* @__PURE__ */ _jsx("div", {
							className: "mini-bars",
							children: [
								28,
								38,
								32,
								50,
								45,
								60,
								53,
								68,
								62,
								78,
								72,
								92
							].map((height, index) => /* @__PURE__ */ _jsx("i", { style: { height: `${height}%` } }, index))
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: "mini-labels",
							children: [/* @__PURE__ */ _jsx("span", { children: "PLAN" }), /* @__PURE__ */ _jsx("span", { children: "PROGRESS" })]
						})
					]
				}),
				/* @__PURE__ */ _jsxs("div", {
					className: "float-tag",
					children: [/* @__PURE__ */ _jsx("span", {}), " A little more clarity"]
				}),
				/* @__PURE__ */ _jsx("span", {
					className: "hero-star",
					children: "✳"
				})
			]
		})]
	});
}
