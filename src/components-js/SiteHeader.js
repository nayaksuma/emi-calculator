import React, { useState } from "react";
import { ArrowUpRight, BadgeIndianRupee, BookOpenCheck, Calculator, House, Menu, X } from "lucide-react";
import "../components-styles/SiteHeader.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const pages = [
	[
		"/calculators",
		"Calculator",
		Calculator
	],
	[
		"/how-it-works",
		"How it works",
		BookOpenCheck
	],
	[
		"/about",
		"About",
		House
	]
];
export default function SiteHeader({ path, navigate }) {
	const [menuOpen, setMenuOpen] = useState(false);
	return /* @__PURE__ */ _jsxs("header", {
		className: "topbar",
		children: [
			/* @__PURE__ */ _jsxs("a", {
				className: "brand",
				href: "/calculators",
				onClick: navigate("/calculators"),
				"aria-label": "EMI Calculator home",
				children: [/* @__PURE__ */ _jsx("span", {
					className: "brand-mark",
					children: /* @__PURE__ */ _jsx(BadgeIndianRupee, { size: 21 })
				}), /* @__PURE__ */ _jsxs("span", { children: ["rupee", /* @__PURE__ */ _jsx("span", {
					className: "brand-accent",
					children: "plan"
				})] })]
			}),
			/* @__PURE__ */ _jsx("button", {
				className: "mobile-menu",
				onClick: () => setMenuOpen((value) => !value),
				"aria-label": menuOpen ? "Close menu" : "Open menu",
				children: menuOpen ? /* @__PURE__ */ _jsx(X, {}) : /* @__PURE__ */ _jsx(Menu, {})
			}),
			/* @__PURE__ */ _jsx("nav", {
				className: `nav-links ${menuOpen ? "menu-open" : ""}`,
				"aria-label": "Main navigation",
				children: pages.map(([to, label, Icon]) => /* @__PURE__ */ _jsxs("a", {
					href: to,
					onClick: (event) => {
						navigate(to)(event);
						setMenuOpen(false);
					},
					className: path === to ? "active" : "",
					"aria-current": path === to ? "page" : undefined,
					children: [/* @__PURE__ */ _jsx(Icon, { size: 16 }), label]
				}, to))
			}),
			/* @__PURE__ */ _jsxs("a", {
				className: "nav-cta",
				href: "/calculators",
				onClick: navigate("/calculators"),
				children: ["Plan a loan ", /* @__PURE__ */ _jsx(ArrowUpRight, { size: 16 })]
			})
		]
	});
}
