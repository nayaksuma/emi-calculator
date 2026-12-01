import React from "react";
import { BadgeIndianRupee } from "lucide-react";
import "../components-styles/SiteFooter.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function SiteFooter({ navigate }) {
	return /* @__PURE__ */ _jsxs("footer", {
		className: "footer",
		children: [
			/* @__PURE__ */ _jsxs("a", {
				className: "brand footer-brand",
				href: "/calculators",
				onClick: navigate("/calculators"),
				children: [/* @__PURE__ */ _jsx("span", {
					className: "brand-mark",
					children: /* @__PURE__ */ _jsx(BadgeIndianRupee, { size: 18 })
				}), /* @__PURE__ */ _jsxs("span", { children: ["rupee", /* @__PURE__ */ _jsx("span", {
					className: "brand-accent",
					children: "plan"
				})] })]
			}),
			/* @__PURE__ */ _jsx("span", { children: "Clear numbers. Confident decisions." }),
			/* @__PURE__ */ _jsx("span", { children: "© 2026 EMI Calculator · For planning purposes only" })
		]
	});
}
