import React, { createContext, useContext, useMemo, useState } from "react";
const EmiContext = createContext(null);
const initialForm = {
	amount: "2500000",
	rate: "8.5",
	tenureMonths: 240
};
export function EmiProvider({ children }) {
	const [form, setForm] = useState(initialForm);
	const [touched, setTouched] = useState({});
	const [tenureUnit, setTenureUnit] = useState("years");
	const [tenureValue, setTenureValue] = useState("20");
	const amount = Number(form.amount);
	const rate = Number(form.rate);
	const tenureMonths = Number(form.tenureMonths);
	const errors = {
		amount: !form.amount || !Number.isFinite(amount) || amount < 1e4 || amount > 1e8,
		rate: !form.rate || !Number.isFinite(rate) || rate <= 0 || rate > 36,
		tenureMonths: !Number.isFinite(tenureMonths) || tenureMonths < 1 || tenureMonths > 360
	};
	const valid = !Object.values(errors).some(Boolean);
	const result = useMemo(() => {
		if (!valid) return null;
		const monthlyRate = rate / 1200;
		const emi = monthlyRate === 0 ? amount / tenureMonths : amount * monthlyRate * (1 + monthlyRate) ** tenureMonths / ((1 + monthlyRate) ** tenureMonths - 1);
		const total = emi * tenureMonths;
		return {
			emi,
			total,
			interest: total - amount,
			months: tenureMonths,
			principalShare: amount / total * 100
		};
	}, [
		amount,
		rate,
		tenureMonths,
		valid
	]);
	const updateField = (key, value) => {
		setForm((current) => ({
			...current,
			[key]: value
		}));
		setTouched((current) => ({
			...current,
			[key]: true
		}));
	};
	const updateTenure = (value) => {
		const normalized = String(value).replace(/^0+(?=\d)/, "");
		setTenureValue(normalized);
		const number = normalized === "" ? "" : Number(normalized);
		const months = normalized === "" ? "" : tenureUnit === "years" ? number * 12 : number;
		setForm((current) => ({ ...current, tenureMonths: months }));
		setTouched((current) => ({ ...current, tenureMonths: true }));
	};
	const changeTenureUnit = (unit) => {
		if (unit === tenureUnit) return;
		const months = Number(form.tenureMonths) || 12;
		if (unit === "years") {
			const years = Math.min(30, Math.max(1, Math.round(months / 12)));
			setForm((current) => ({ ...current, tenureMonths: years * 12 }));
			setTenureValue(String(years));
		} else {
			const roundedMonths = Math.min(360, Math.max(1, Math.round(months)));
			setForm((current) => ({ ...current, tenureMonths: roundedMonths }));
			setTenureValue(String(roundedMonths));
		}
		setTenureUnit(unit);
	};
	const reset = () => {
		setForm(initialForm);
		setTouched({});
		setTenureUnit("years");
		setTenureValue("20");
	};
	return React.createElement(EmiContext.Provider, { value: {
		form,
		amount,
		rate,
		tenureMonths,
		tenureUnit,
		tenureValue,
		errors,
		touched,
		valid,
		result,
		updateField,
		updateTenure,
		changeTenureUnit,
		reset
	} }, children);
}
export function useEmi() {
	const context = useContext(EmiContext);
	if (!context) throw new Error("useEmi must be used inside EmiProvider");
	return context;
}
