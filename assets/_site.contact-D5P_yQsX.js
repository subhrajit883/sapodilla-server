import { t as Introduction_default } from "./Introduction-ByU634ri.js";
import { t as FadeUp } from "./RevealText-XoPAnndk.js";
import { t as PageHero } from "./PageHero-BluWq6PK.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
//#region src/routes/_site.contact.tsx?tsr-split=component
var blocks = [
	{
		Icon: MapPin,
		title: "Address",
		lines: [
			"DD 7, Salt Lake Road",
			"DD Block, Sector 1",
			"Bidhannagar, Kolkata 700064"
		]
	},
	{
		Icon: Phone,
		title: "Phone",
		lines: ["+91 62903 45033"]
	},
	{
		Icon: Mail,
		title: "Email",
		lines: ["sapodillakolkata@gmail.com"]
	},
	{
		Icon: Clock,
		title: "Hours",
		lines: [
			"Mon–Thu  12 PM — 11 PM",
			"Fri–Sat  12 PM — 12 AM",
			"Sun  12 PM — 11:30 PM"
		]
	}
];
function ContactPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: "Contact",
		title: "Find Your Way to Sapodilla",
		subtitle: "Whether it's a casual lunch or a special evening, we're ready to welcome you with authentic flavors and gracious hospitality.",
		image: Introduction_default
	}), /* @__PURE__ */ jsx("section", {
		className: "py-24 lg:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-350 px-6 lg:px-12",
			children: [/* @__PURE__ */ jsx("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: blocks.map((b, i) => /* @__PURE__ */ jsx(FadeUp, {
					delay: i * .06,
					children: /* @__PURE__ */ jsxs("div", {
						className: "group h-full border border-gold/15 bg-card p-8 transition-colors hover:border-gold/50 rounded-2xl",
						children: [
							/* @__PURE__ */ jsx(b.Icon, {
								size: 22,
								className: "text-gold"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "eyebrow mt-6",
								children: b.title
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-3 space-y-1 text-sm text-ivory/80 rounded-2xl",
								children: b.lines.map((l) => /* @__PURE__ */ jsx("p", { children: l }, l))
							})
						]
					})
				}, b.title))
			}), /* @__PURE__ */ jsx(FadeUp, {
				delay: .2,
				children: /* @__PURE__ */ jsx("div", {
					className: "mt-16 overflow-hidden border border-gold/20",
					children: /* @__PURE__ */ jsx("iframe", {
						title: "Map",
						src: "https://www.google.com/maps?q=Sapodilla+Kolkata+Salt+Lake&output=embed",
						className: "h-120 w-full grayscale-40 contrast-110",
						loading: "lazy"
					})
				})
			})]
		})
	})] });
}
//#endregion
export { ContactPage as component };
