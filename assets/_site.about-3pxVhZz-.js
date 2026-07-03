import { n as RevealText, t as FadeUp } from "./RevealText-XoPAnndk.js";
import { i as google_default, n as swiggy_default, r as Zomato_default, t as about_default } from "./about-BzyCXmcu.js";
import { useEffect, useRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { Star } from "lucide-react";
//#region src/routes/_site.about.tsx?tsr-split=component
var ratings = [
	{
		name: "Google",
		logo: google_default,
		rating: "4.5"
	},
	{
		name: "Zomato",
		logo: Zomato_default,
		rating: "4.6"
	},
	{
		name: "Swiggy",
		logo: swiggy_default,
		rating: "4.5"
	}
];
function AboutPage() {
	const ref = useRef(null);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const onMove = (e) => {
			const r = el.getBoundingClientRect();
			const x = ((e.clientX - r.left) / r.width - .5) * 16;
			const y = ((e.clientY - r.top) / r.height - .5) * 16;
			el.style.transform = `scale(1.06) translate3d(${x}px, ${y}px, 0)`;
		};
		const onLeave = () => {
			el.style.transform = "scale(1.06) translate3d(0,0,0)";
		};
		const parent = el.parentElement;
		parent?.addEventListener("mousemove", onMove);
		parent?.addEventListener("mouseleave", onLeave);
		return () => {
			parent?.removeEventListener("mousemove", onMove);
			parent?.removeEventListener("mouseleave", onLeave);
		};
	}, []);
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-card py-32 lg:py-48",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "pointer-events-none absolute inset-0 opacity-50",
				style: { background: "var(--gradient-radial-glow)" }
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto grid max-w-350 gap-16 px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-24 lg:px-12",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative aspect-4/5 overflow-hidden rounded-2xl",
					children: [/* @__PURE__ */ jsx("img", {
						ref,
						src: about_default,
						alt: "Chef",
						loading: "lazy",
						className: " h-full w-full object-cover transition-transform duration-500 ",
						style: { transform: "scale(1.06)" }
					}), /* @__PURE__ */ jsx("div", { className: "absolute inset-0 ring-1 ring-gold/30" })]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col justify-center",
					children: [
						/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsx("span", {
							className: "eyebrow",
							children: "◆ About Sapodilla"
						}) }),
						/* @__PURE__ */ jsx(RevealText, {
							as: "h2",
							className: "mt-6 font-display text-5xl leading-[1.20] text-ivory lg:text-7xl ",
							children: "One of Kolkata's Finest Pan-Asian Dining Destinations"
						}),
						/* @__PURE__ */ jsx(FadeUp, {
							delay: .2,
							children: /* @__PURE__ */ jsxs("div", {
								className: "mt-10 max-w-xl space-y-6 text-lg leading-relaxed text-muted-foreground",
								children: [/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx("strong", { children: "Sapodilla" }), " is a luxury Asian restaurant in Kolkata, offering a curated menu of Asian cuisine. With elegant décor and personalized service, we deliver an exquisite dining experience for those seeking sophistication and exceptional flavors"] }), /* @__PURE__ */ jsx("p", { children: "Widely recognised as one of the best restaurants in Kolkata for Pan-Asian cuisine, Sapodilla combines luxury, ambience and culinary excellence to create a dining experience that guests remember long after their visit." })]
							})
						}),
						/* @__PURE__ */ jsx(FadeUp, {
							delay: .35,
							children: /* @__PURE__ */ jsx("p", {
								className: "mt-8 font-display text-2xl italic text-gold",
								children: "Crafted with passion. Served with elegance."
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "py-24",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-6xl px-6",
					children: [
						/* @__PURE__ */ jsxs(RevealText, {
							as: "h2",
							className: "md:mt-6  text-center items-center font-display text-3xl text-ivory lg:text-5xl  leading-relaxed",
							children: [
								"Trusted by Diners Across ",
								/* @__PURE__ */ jsxs("span", {
									className: "font-semibold",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-[#4285F4]",
											children: "G"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#EA4335]",
											children: "o"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FBBC05]",
											children: "o"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#4285F4]",
											children: "g"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#34A853]",
											children: "l"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#EA4335]",
											children: "e"
										})
									]
								}),
								", ",
								/* @__PURE__ */ jsxs("span", {
									className: "font-semibold",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-[#E23744]",
											children: "Z"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#E23744]",
											children: "o"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#E23744]",
											children: "m"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#E23744]",
											children: "a"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#E23744]",
											children: "t"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#E23744]",
											children: "o"
										})
									]
								}),
								" & ",
								/* @__PURE__ */ jsxs("span", {
									className: "font-semibold",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FC8019]",
											children: "S"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FC8019]",
											children: "w"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FC8019]",
											children: "i"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FC8019]",
											children: "g"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FC8019]",
											children: "g"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[#FC8019]",
											children: "y"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-6 max-w-3xl text-center text-muted-foreground leading-relaxed",
							children: "Thousands of guests have rated Sapodilla for its authentic Pan-Asian cuisine, elegant ambience, premium hospitality and memorable dining experience."
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-16 grid gap-2 md:gap-6 md:grid-cols-3 grid-cols-3",
							children: ratings.map((item) => /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl border border-gold/20 bg-card md:p-8 p-4 text-center transition hover:-translate-y-2 hover:border-gold/60",
								children: [
									/* @__PURE__ */ jsx("img", {
										src: item.logo,
										alt: item.name,
										className: "mx-auto md:h-10 h-8 object-contain"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "mt-6 flex justify-center gap-1",
										children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, {
											size: 18,
											className: "fill-gold text-gold"
										}, i))
									}),
									/* @__PURE__ */ jsx("p", {
										className: "md:mt-4 mt-2 font-display md:text-5xl text-3xl text-ivory",
										children: item.rating
									})
								]
							}, item.name))
						})
					]
				})
			})
		]
	});
}
//#endregion
export { AboutPage as component };
