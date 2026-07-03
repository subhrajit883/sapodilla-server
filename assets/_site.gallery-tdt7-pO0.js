import { n as sushi_default, t as bao_default } from "./bao-B3bV1wZK.js";
import { a as dimsum_default, i as thai_default, n as wagyu_default, r as cocktail_default, t as dessert_default } from "./dessert-CgpaHeya.js";
import { t as Introduction_default } from "./Introduction-ByU634ri.js";
import { t as FadeUp } from "./RevealText-XoPAnndk.js";
import { t as PageHero } from "./PageHero-BluWq6PK.js";
import { t as hero_default } from "./hero-sK8Bx3-4.js";
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
//#region src/routes/_site.gallery.tsx?tsr-split=component
var all = [
	{
		src: Introduction_default,
		cat: "Introduction"
	},
	{
		src: sushi_default,
		cat: "Food"
	},
	{
		src: cocktail_default,
		cat: "Cocktails"
	},
	{
		src: hero_default,
		cat: "Interiors"
	},
	{
		src: dimsum_default,
		cat: "Food"
	},
	{
		src: thai_default,
		cat: "Food"
	},
	{
		src: wagyu_default,
		cat: "Food"
	},
	{
		src: bao_default,
		cat: "Food"
	},
	{
		src: dessert_default,
		cat: "Food"
	}
];
var filters = [
	"All",
	"Food",
	"Interiors",
	"Cocktails",
	"Events"
];
function GalleryPage() {
	const [f, setF] = useState("All");
	const [open, setOpen] = useState(null);
	const items = all.filter((x) => f === "All" || x.cat === f);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Gallery",
			title: "An immersive showcase",
			subtitle: "A visual diary of plates, rooms and rituals — the small moments that compose an evening at Sapodilla.",
			image: hero_default
		}),
		/* @__PURE__ */ jsx("section", {
			className: "py-24 lg:py-32",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-350 px-6 lg:px-12",
				children: [/* @__PURE__ */ jsx("div", {
					className: "mb-12 flex flex-wrap gap-3",
					children: filters.map((x) => /* @__PURE__ */ jsx("button", {
						onClick: () => setF(x),
						className: `border px-5 py-2.5 text-xs uppercase tracking-[0.25em] transition-all ${f === x ? "border-gold bg-gold text-background" : "border-gold/25 text-ivory/70 hover:border-gold/60"}`,
						children: x
					}, x))
				}), /* @__PURE__ */ jsx("div", {
					className: "columns-1 gap-4 sm:columns-2 lg:columns-3 *:mb-4",
					children: items.map((it, i) => /* @__PURE__ */ jsx(FadeUp, {
						delay: i * .04,
						children: /* @__PURE__ */ jsxs("button", {
							onClick: () => setOpen(it.src),
							className: "group relative block w-full overflow-hidden",
							children: [
								/* @__PURE__ */ jsx("img", {
									src: it.src,
									alt: "",
									loading: "lazy",
									className: "w-full transition-transform duration-1000 group-hover:scale-110"
								}),
								/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-background/0 transition-colors group-hover:bg-background/30" }),
								/* @__PURE__ */ jsx("div", {
									className: "absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-background/95 p-4 transition-transform duration-500 group-hover:translate-y-0",
									children: /* @__PURE__ */ jsx("span", {
										className: "eyebrow",
										children: it.cat
									})
								})
							]
						})
					}, it.src + i))
				})]
			})
		}),
		/* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxs(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			onClick: () => setOpen(null),
			className: "fixed inset-0 z-100 flex items-center justify-center bg-background/95 backdrop-blur-xl p-6",
			children: [/* @__PURE__ */ jsx("button", {
				className: "absolute top-6 right-6 text-ivory",
				onClick: () => setOpen(null),
				children: /* @__PURE__ */ jsx(X, { size: 28 })
			}), /* @__PURE__ */ jsx(motion.img, {
				initial: { scale: .92 },
				animate: { scale: 1 },
				exit: { scale: .92 },
				src: open,
				alt: "",
				className: "max-h-[88vh] max-w-[92vw] object-contain ring-1 ring-gold/30"
			})]
		}) })
	] });
}
//#endregion
export { GalleryPage as component };
