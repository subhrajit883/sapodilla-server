import { n as RevealText, t as FadeUp } from "./RevealText-XoPAnndk.js";
import { t as PageHero } from "./PageHero-BluWq6PK.js";
import { t as hero_default } from "./hero-sK8Bx3-4.js";
import { t as ReservationForm } from "./ReservationForm-C2OI2LXK.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Briefcase, Cake, Sparkles, Users } from "lucide-react";
//#region src/assets/restaurant2.jpg
var restaurant2_default = "/assets/restaurant2-B8OgHLPl.jpg";
//#endregion
//#region src/routes/_site.private-dining.tsx?tsr-split=component
var offerings = [
	{
		icon: Briefcase,
		title: "Corporate Events",
		body: "Intimate boardrooms and chef-led tasting menus, ideal for 8 — 24 guests."
	},
	{
		icon: Cake,
		title: "Birthdays",
		body: "Personalized menus, custom cakes and a private host for your evening."
	},
	{
		icon: Sparkles,
		title: "Celebrations",
		body: "Anniversaries, engagements and milestones designed to feel cinematic."
	},
	{
		icon: Users,
		title: "Private Gatherings",
		body: "Full venue buyouts for up to 80 guests with a dedicated F&B captain."
	}
];
function PrivateDiningPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Private Dining",
			title: "An evening of your own",
			subtitle: "Two private rooms, a chef's table and full venue buyouts — all built around your guest list.",
			image: restaurant2_default
		}),
		/* @__PURE__ */ jsx("section", {
			className: "py-24 lg:py-32",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-350 px-6 lg:px-12",
				children: /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 lg:grid-cols-2 lg:gap-8",
					children: offerings.map((o, i) => /* @__PURE__ */ jsx(FadeUp, {
						delay: i * .08,
						children: /* @__PURE__ */ jsxs("div", {
							className: "group flex h-full gap-6 border border-gold/15 bg-card p-8 transition-colors hover:border-gold/50 lg:p-10",
							children: [/* @__PURE__ */ jsx(o.icon, {
								size: 28,
								className: "text-gold shrink-0"
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-display text-3xl text-ivory",
								children: o.title
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base",
								children: o.body
							})] })]
						})
					}, o.title))
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-card py-24 lg:py-32",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-350 gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:px-12",
				children: [/* @__PURE__ */ jsx("div", {
					className: "relative aspect-4/5 overflow-hidden",
					children: /* @__PURE__ */ jsx("img", {
						src: hero_default,
						alt: "",
						loading: "lazy",
						className: "h-full w-full object-cover"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col justify-center",
					children: [
						/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsx("span", {
							className: "eyebrow",
							children: "◆ Enquire"
						}) }),
						/* @__PURE__ */ jsx(RevealText, {
							as: "h2",
							className: "mt-6 font-display text-4xl text-ivory lg:text-6xl",
							children: "Tell us about your evening"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-6 text-muted-foreground",
							children: "Our private events team will reach out within 24 hours."
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-10",
							children: /* @__PURE__ */ jsx(ReservationForm, {
								includeGuests: true,
								includeEventType: true
							})
						})
					]
				})]
			})
		})
	] });
}
//#endregion
export { PrivateDiningPage as component };
