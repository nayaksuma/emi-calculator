import React, { useEffect, useState } from "react";
import { EmiProvider } from "./context/EmiContext.js";
import SiteHeader from "./components-js/SiteHeader.js";
import SiteFooter from "./components-js/SiteFooter.js";
import CalculatorPage from "./pages-js/CalculatorPage.js";
import HowItWorksPage from "./pages-js/HowItWorksPage.js";
import AboutPage from "./pages-js/AboutPage.js";
import "./App.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const pages = {
	"/calculators": CalculatorPage,
	"/how-it-works": HowItWorksPage,
	"/about": AboutPage
};
export default function App() {
	const [path, setPath] = useState(() => pages[window.location.pathname] ? window.location.pathname : "/calculators");
	useEffect(() => {
		const pop = () => setPath(pages[window.location.pathname] ? window.location.pathname : "/calculators");
		window.addEventListener("popstate", pop);
		return () => window.removeEventListener("popstate", pop);
	}, []);
	const navigate = (to) => (event) => {
		if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
		event?.preventDefault();
		window.history.pushState({}, "", to);
		setPath(to);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const Page = pages[path] || CalculatorPage;
	return /* @__PURE__ */ _jsx(EmiProvider, { children: /* @__PURE__ */ _jsxs("div", {
		className: "site-shell",
		children: [
			/* @__PURE__ */ _jsx(SiteHeader, {
				path,
				navigate
			}),
			/* @__PURE__ */ _jsx("main", {
				className: "page-content",
				children: /* @__PURE__ */ _jsx(Page, { navigate })
			}, path),
			/* @__PURE__ */ _jsx(SiteFooter, { navigate })
		]
	}) });
}
