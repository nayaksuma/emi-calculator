import React from "react";
import { CircleHelp, LockKeyhole, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useEmi } from "../context/EmiContext.js";
import TenurePicker from "./TenurePicker.js";
import "../components-styles/LoanDetailsForm.css";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function LoanDetailsForm() {
	const { form, amount, rate, errors, touched, tenureMonths, tenureUnit, tenureValue, updateField, reset } = useEmi();
	const sliderAmount = Math.min(1e7, Math.max(1e5, amount || 1e5));
	const tenureMax = tenureUnit === "years" ? 30 : 360;
	return /* @__PURE__ */ _jsxs("div", {
		className: "inputs-panel",
		children: [
			/* @__PURE__ */ _jsxs("div", {
				className: "panel-title",
				children: [
					/* @__PURE__ */ _jsx("span", {
						className: "panel-icon",
						children: /* @__PURE__ */ _jsx(SlidersHorizontal, { size: 18 })
					}),
					/* @__PURE__ */ _jsxs("div", { children: [/* @__PURE__ */ _jsx("h3", { children: "Set your loan details" }), /* @__PURE__ */ _jsx("p", { children: "There are no wrong answers. Start with an estimate." })] }),
					/* @__PURE__ */ _jsxs("button", {
						className: "reset-button",
						onClick: reset,
						type: "button",
						children: [/* @__PURE__ */ _jsx(RotateCcw, { size: 13 }), /* @__PURE__ */ _jsx("span", { children: "Reset" })]
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "field-group",
				children: [
					/* @__PURE__ */ _jsxs("div", {
						className: "field-label",
						children: [/* @__PURE__ */ _jsx("label", {
							htmlFor: "amount",
							children: "How much would you like to borrow?"
						}), /* @__PURE__ */ _jsx("span", { children: "Loan amount" })]
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: `input-box ${touched.amount && errors.amount ? "invalid" : ""}`,
						children: [
							/* @__PURE__ */ _jsx("span", {
								className: "input-prefix",
								children: "₹"
							}),
							/* @__PURE__ */ _jsx("input", {
								id: "amount",
								type: "number",
								min: "10000",
								max: "100000000",
								step: "10000",
								inputMode: "numeric",
								value: form.amount,
								onChange: (event) => updateField("amount", event.target.value),
								"aria-invalid": Boolean(touched.amount && errors.amount),
								"aria-describedby": "amount-hint amount-error"
							}),
							/* @__PURE__ */ _jsx("span", {
								className: "input-suffix",
								children: "INR"
							})
						]
					}),
					/* @__PURE__ */ _jsx("input", {
						className: "range",
						"aria-label": "Loan amount slider",
						type: "range",
						min: "100000",
						max: "10000000",
						step: "100000",
						value: sliderAmount,
						onChange: (event) => updateField("amount", event.target.value),
						style: { "--progress": `${(sliderAmount - 1e5) / 99e5 * 100}%` }
					}),
					/* @__PURE__ */ _jsxs("div", {
						className: "range-ends",
						children: [/* @__PURE__ */ _jsx("span", { children: "₹1 Lakh" }), /* @__PURE__ */ _jsx("span", { children: "₹1 Crore" })]
					}),
					/* @__PURE__ */ _jsx("small", {
						id: "amount-hint",
						children: "Enter an amount between ₹10,000 and ₹10 crore."
					}),
					touched.amount && errors.amount && /* @__PURE__ */ _jsx("small", {
						className: "error",
						id: "amount-error",
						children: "Please enter an amount from ₹10,000 to ₹10 crore."
					})
				]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "field-row",
				children: [/* @__PURE__ */ _jsxs("div", {
					className: "field-group",
					children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "field-label",
							children: [/* @__PURE__ */ _jsx("label", {
								htmlFor: "rate",
								children: "Interest rate"
							}), /* @__PURE__ */ _jsx("span", { children: "Annual" })]
						}),
						/* @__PURE__ */ _jsxs("div", {
							className: `input-box ${touched.rate && errors.rate ? "invalid" : ""}`,
							children: [/* @__PURE__ */ _jsx("input", {
								id: "rate",
								type: "number",
								min: "0.1",
								max: "36",
								step: "0.1",
								value: form.rate,
								onChange: (event) => updateField("rate", event.target.value),
								"aria-invalid": Boolean(touched.rate && errors.rate),
								"aria-describedby": "rate-error"
							}), /* @__PURE__ */ _jsx("span", {
								className: "input-suffix",
								children: "% p.a."
							})]
						}),
						touched.rate && errors.rate && /* @__PURE__ */ _jsx("small", {
							className: "error",
							id: "rate-error",
							children: "Enter a rate above 0% and up to 36%."
						})
					]
				}), /* @__PURE__ */ _jsxs("div", {
					className: "field-group tenure-group",
					children: [
						/* @__PURE__ */ _jsxs("div", {
							className: "field-label",
							children: [/* @__PURE__ */ _jsx("label", {
								id: "tenure-label",
								children: "Repayment period"
							}), /* @__PURE__ */ _jsxs("span", { children: [tenureValue ? tenureMonths.toLocaleString("en-IN") : "—", " months total"] })]
						}),
						/* @__PURE__ */ _jsx(TenurePicker, {}),
						/* @__PURE__ */ _jsxs("small", {
							id: "tenure-help",
							children: [
								"Type 1–",
								tenureMax,
								" ",
								tenureUnit,
								"."
							]
						}),
						touched.tenureMonths && errors.tenureMonths && /* @__PURE__ */ _jsxs("small", {
							className: "error",
							id: "tenure-error",
							children: [
								"Enter a term from 1 to ",
								tenureMax,
								" ",
								tenureUnit,
								"."
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "assumption",
				children: [/* @__PURE__ */ _jsx(CircleHelp, { size: 15 }), /* @__PURE__ */ _jsx("span", { children: "This estimate assumes your interest rate stays the same." })]
			}),
			/* @__PURE__ */ _jsxs("div", {
				className: "privacy-line",
				children: [/* @__PURE__ */ _jsx(LockKeyhole, { size: 13 }), " Your figures stay in this browser and are not saved."]
			})
		]
	});
}
