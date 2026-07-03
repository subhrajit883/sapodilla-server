import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { Check } from "lucide-react";
//#region src/components/ReservationForm.tsx
function ReservationForm({ includeGuests = true, includeEventType = true }) {
	const [done, setDone] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [reservationType, setReservationType] = useState("table");
	if (done) return /* @__PURE__ */ jsxs("div", {
		className: "border border-gold/40 bg-card p-10 text-center",
		children: [
			/* @__PURE__ */ jsx(Check, {
				className: "mx-auto text-gold",
				size: 36
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "mt-6 font-display text-3xl text-ivory",
				children: "Request received"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-3 text-muted-foreground",
				children: "Our concierge will confirm your booking within an hour."
			})
		]
	});
	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		const formData = new FormData(e.currentTarget);
		try {
			const response = await fetch("https://formspree.io/f/mgojlzgb", {
				method: "POST",
				body: formData,
				headers: { Accept: "application/json" }
			});
			if (response.ok) setDone(true);
			else {
				const data = await response.json();
				if (data.errors) setError(data.errors.map((err) => err.message).join(", "));
				else setError("Failed to submit the form. Please try again.");
			}
		} catch (err) {
			setError("A network error occurred. Please check your connection and try again.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: handleSubmit,
		className: "grid gap-5 sm:grid-cols-2",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "sm:col-span-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex overflow-hidden rounded-xl border border-gold/25",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setReservationType("table"),
						className: `flex-1 cursor-pointer py-3 text-sm font-medium transition-all ${reservationType === "table" ? "bg-gold text-background" : "bg-transparent text-muted-foreground hover:text-ivory"}`,
						children: "Reserve a Table"
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setReservationType("occasion"),
						className: `flex-1 cursor-pointer py-3 text-sm font-medium transition-all ${reservationType === "occasion" ? "bg-gold text-background" : "bg-transparent text-muted-foreground hover:text-ivory"}`,
						children: "Reserve for an Occasion"
					})]
				}), /* @__PURE__ */ jsx("input", {
					type: "hidden",
					name: "reservation_type",
					value: reservationType
				})]
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Name",
				name: "name",
				required: true
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Phone",
				name: "phone",
				type: "tel",
				required: true
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Email",
				name: "email",
				type: "email",
				required: true,
				className: "sm:col-span-2"
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Date",
				name: "reservation_date",
				type: "date",
				required: true
			}),
			/* @__PURE__ */ jsx(Field, {
				label: "Time",
				name: "reservation_time",
				type: "time",
				required: true
			}),
			includeGuests && /* @__PURE__ */ jsx(Field, {
				label: "No of Guest(s)",
				name: "guests",
				type: "number",
				required: true,
				min: 1,
				max: 200
			}),
			includeEventType && reservationType === "occasion" && /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col",
				children: [/* @__PURE__ */ jsx("label", {
					className: "eyebrow mb-2",
					children: "Occasion"
				}), /* @__PURE__ */ jsx("select", {
					name: "occasion",
					required: reservationType === "occasion",
					className: "border border-gold/25 bg-transparent px-4 py-3 text-ivory outline-none transition-colors focus:border-gold",
					children: [
						"Corporate",
						"Birthday",
						"Anniversary",
						"Private buyout",
						"Other"
					].map((x) => /* @__PURE__ */ jsx("option", {
						className: "bg-background",
						children: x
					}, x))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "sm:col-span-2 flex flex-col",
				children: [/* @__PURE__ */ jsx("label", {
					className: "eyebrow mb-2",
					children: "Special requests (if any)"
				}), /* @__PURE__ */ jsx("textarea", {
					name: "special_requests",
					rows: 3,
					className: "border border-gold/25 bg-transparent px-4 py-3 text-ivory outline-none transition-colors focus:border-gold"
				})]
			}),
			error && /* @__PURE__ */ jsx("p", {
				className: "sm:col-span-2 text-sm text-red-500",
				children: error
			}),
			/* @__PURE__ */ jsxs("button", {
				type: "submit",
				disabled: loading,
				className: "group cursor-pointer relative sm:col-span-2 mt-2 overflow-hidden bg-gold px-8 py-4 text-[0.78rem] uppercase tracking-[0.3em] text-background disabled:opacity-50",
				children: [/* @__PURE__ */ jsx("span", { className: "absolute inset-0 translate-y-full bg-ivory transition-transform duration-500 group-hover:translate-y-0" }), /* @__PURE__ */ jsx("span", {
					className: "relative",
					children: loading ? "Sending..." : "Confirm Reservation"
				})]
			})
		]
	});
}
function Field({ label, className = "", ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		className: `flex flex-col ${className}`,
		children: [/* @__PURE__ */ jsx("label", {
			className: "eyebrow mb-2",
			children: label
		}), /* @__PURE__ */ jsx("input", {
			...props,
			className: "border border-gold/25 bg-transparent px-4 py-3 text-ivory outline-none transition-colors focus:border-gold"
		})]
	});
}
//#endregion
export { ReservationForm as t };
