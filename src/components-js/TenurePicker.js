import React from "react";
import { useEmi } from "../context/EmiContext.js";
import "../components-styles/TenurePicker.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function TenurePicker() {
	const { tenureUnit, tenureValue, errors, touched, updateTenure, changeTenureUnit } = useEmi();
	const max = tenureUnit === "years" ? 30 : 360;
	return /* @__PURE__ */ _jsxs("div", {
		className: "tenure-picker",
		children: [/* @__PURE__ */ _jsxs("div", {
			className: "tenure-units",
			role: "group",
			"aria-label": "Tenure unit",
			children: [/* @__PURE__ */ _jsx("button", {
				type: "button",
				className: tenureUnit === "years" ? "selected" : "",
				"aria-pressed": tenureUnit === "years",
				onClick: () => changeTenureUnit("years"),
				children: "Years"
			}), /* @__PURE__ */ _jsx("button", {
				type: "button",
				className: tenureUnit === "months" ? "selected" : "",
				"aria-pressed": tenureUnit === "months",
				onClick: () => changeTenureUnit("months"),
				children: "Months"
			})]
		}), /* @__PURE__ */ _jsxs("div", {
			className: `tenure-value ${touched.tenureMonths && errors.tenureMonths ? "invalid" : ""}`,
			children: [/* @__PURE__ */ _jsx("input", {
				id: "tenure",
				type: "number",
				min: "1",
				max,
				step: "1",
				inputMode: "numeric",
				value: tenureValue,
				onChange: (event) => updateTenure(event.target.value),
				"aria-labelledby": "tenure-label",
				"aria-invalid": Boolean(touched.tenureMonths && errors.tenureMonths),
				"aria-describedby": touched.tenureMonths && errors.tenureMonths ? "tenure-help tenure-error" : "tenure-help"
			}), /* @__PURE__ */ _jsx("span", { children: tenureUnit === "years" ? "years" : "months" })]
		})]
	});
}
