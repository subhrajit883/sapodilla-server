import { t as FadeUp } from "./RevealText-XoPAnndk.js";
import { t as PageHero } from "./PageHero-BluWq6PK.js";
import { t as hero_default } from "./hero-sK8Bx3-4.js";
import { t as ReservationForm } from "./ReservationForm-C2OI2LXK.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Mail, Phone } from "lucide-react";
//#region src/routes/_site.reservations.tsx?tsr-split=component
function ReservationsPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: "Reservations",
		title: "Book your special day",
		image: hero_default
	}), /* @__PURE__ */ jsx("section", {
		className: "py-24 lg:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-300 rounded-2xl gap-16 px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-24 lg:px-12",
			children: [/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-lg rounded-3xl md:p-8 ",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold",
						children: "◆ Reservations"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-6 font-display text-4xl leading-tight text-ivory lg:text-5xl",
						children: "Celebrate your Occasion with Sapodilla"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-5 md:text-lg text-sm leading-8 text-muted-foreground",
						children: "We're delighted to welcome you. Reserve online or reach us directly for special occasions, private dining, or group reservations."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-10 space-y-5",
						children: [/* @__PURE__ */ jsxs("a", {
							href: "tel:+916290345033",
							className: "group flex items-center gap-4 rounded-2xl border border-gold/15 bg-white/5 p-4 transition-all duration-300 hover:border-gold/40 hover:bg-gold/10",
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex h-12 w-12 items-center justify-center rounded-full bg-gold/15",
								children: /* @__PURE__ */ jsx(Phone, { className: "h-5 w-5 text-gold" })
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs uppercase tracking-[0.25em] text-muted-foreground",
								children: "Call Us"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 md:text-lg text-md font-medium text-ivory group-hover:text-gold transition-colors",
								children: "+91 62903 45033"
							})] })]
						}), /* @__PURE__ */ jsxs("a", {
							href: "mailto:sapodillakolkata@gmail.com",
							className: "group flex items-center gap-4 rounded-2xl border border-gold/15 bg-white/5 p-4 transition-all duration-300 hover:border-gold/40 hover:bg-gold/10",
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex h-12 w-12 items-center justify-center rounded-full bg-gold/15",
								children: /* @__PURE__ */ jsx(Mail, { className: "h-5 w-5 text-gold" })
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs uppercase tracking-[0.25em] text-muted-foreground",
								children: "Email"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 md:text-lg text-md font-medium text-ivory break-all group-hover:text-gold transition-colors",
								children: "sapodillakolkata@gmail.com"
							})] })]
						})]
					})
				]
			}) }), /* @__PURE__ */ jsx(FadeUp, {
				delay: .15,
				children: /* @__PURE__ */ jsx("div", {
					className: "glass-card p-8 lg:p-10 rounded-2xl",
					children: /* @__PURE__ */ jsx(ReservationForm, {})
				})
			})]
		})
	})] });
}
//#endregion
export { ReservationsPage as component };
