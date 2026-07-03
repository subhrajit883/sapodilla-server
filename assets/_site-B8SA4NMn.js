import { t as logo_default } from "./logo-DFlMHU29.js";
import { useEffect, useState } from "react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
import { Facebook, Instagram, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
//#region src/components/Navbar.tsx
var links = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/menu",
		label: "Menu"
	},
	{
		to: "/gallery",
		label: "Gallery"
	},
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const { location } = useRouterState();
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	useEffect(() => {
		setOpen(false);
	}, [location.pathname]);
	return /* @__PURE__ */ jsxs("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-background/70 border-b border-gold/15 py-4" : "bg-transparent py-6"}`,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-350 items-center justify-between px-6 lg:px-12",
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "group flex flex-col leading-none",
					children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("img", {
						src: logo_default,
						alt: "Sapodilla restaurant",
						className: "h-10 w-14 "
					}) })
				}),
				/* @__PURE__ */ jsx("nav", {
					className: "hidden items-center gap-9 lg:flex",
					children: links.map((l) => {
						const active = location.pathname === l.to;
						return /* @__PURE__ */ jsxs(Link, {
							to: l.to,
							className: "group relative text-[0.78rem] uppercase tracking-[0.25em] text-ivory/75 transition-colors hover:text-gold",
							children: [l.label, /* @__PURE__ */ jsx("span", { className: `absolute -bottom-2 left-0 h-px bg-gold transition-all duration-500 ${active ? "w-full" : "w-0 group-hover:w-full"}` })]
						}, l.to);
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ jsxs(Link, {
						to: "/reservations",
						className: "group relative inline-flex items-center gap-2 overflow-hidden border border-gold/50 px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.25em] text-ivory transition-colors hover:text-background",
						children: [/* @__PURE__ */ jsx("span", { className: "absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 group-hover:translate-x-0" }), /* @__PURE__ */ jsx("span", {
							className: "relative",
							children: "Reserve"
						})]
					})
				}),
				/* @__PURE__ */ jsx("button", {
					onClick: () => setOpen((s) => !s),
					className: "lg:hidden text-ivory",
					"aria-label": "Toggle menu",
					children: open ? /* @__PURE__ */ jsx(X, { size: 24 }) : /* @__PURE__ */ jsx(Menu, { size: 24 })
				})
			]
		}), /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(motion.div, {
			initial: {
				opacity: 0,
				y: -10
			},
			animate: {
				opacity: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				y: -10
			},
			transition: { duration: .3 },
			className: "lg:hidden absolute inset-x-0 top-full bg-background/95 backdrop-blur-xl border-t border-gold/15",
			children: /* @__PURE__ */ jsx("div", {
				className: "flex flex-col p-6 gap-1",
				children: links.map((l, i) => /* @__PURE__ */ jsx(motion.div, {
					initial: {
						opacity: 0,
						x: -10
					},
					animate: {
						opacity: 1,
						x: 0
					},
					transition: { delay: i * .04 },
					children: /* @__PURE__ */ jsx(Link, {
						to: l.to,
						className: "block py-3 text-lg font-display text-ivory border-b border-gold/10",
						children: l.label
					})
				}, l.to))
			})
		}) })]
	});
}
//#endregion
//#region src/components/Footer.tsx
function Footer() {
	const socialLinks = [{
		icon: Instagram,
		href: "https://www.instagram.com/sapodilla_asian/",
		label: "Instagram",
		color: "red-500"
	}, {
		icon: Facebook,
		href: "https://www.facebook.com/people/Sapodilla/61566458251288/",
		label: "blue-500"
	}];
	return /* @__PURE__ */ jsxs("footer", {
		className: "relative overflow-hidden border-t border-gold/15 bg-background pt-24 pb-10",
		children: [/* @__PURE__ */ jsx("div", {
			className: "pointer-events-none absolute inset-0 opacity-40",
			style: { background: "var(--gradient-radial-glow)" }
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-350 px-6 lg:px-12",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-display text-4xl text-ivory",
							children: "Sapodilla"
						}),
						/* @__PURE__ */ jsx("span", { className: "gold-divider mt-4 mb-6 block" }),
						/* @__PURE__ */ jsx("p", {
							className: "max-w-sm text-sm leading-relaxed text-muted-foreground",
							children: "Sapodilla is a luxury Asian restaurant in Kolkata, offering a curated menu of Asian cuisine. With elegant décor and personalized service, we deliver an exquisite dining experience for those seeking sophistication and exceptional flavors."
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/reservations",
							className: "mt-8 inline-flex items-center gap-3 border border-gold/50 px-6 py-3 text-[0.72rem] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-background",
							children: "Reserve a Table"
						})
					] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "eyebrow mb-5",
						children: "Explore"
					}), /* @__PURE__ */ jsx("ul", {
						className: "space-y-3 text-sm text-ivory/80",
						children: [
							"Menu",
							"Gallery",
							"Private Dining",
							"Contact"
						].map((x) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: `/${x.toLowerCase().replace(" ", "-")}`,
							className: "transition-colors hover:text-gold",
							children: x
						}) }, x))
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "eyebrow mb-5",
						children: "Contact"
					}), /* @__PURE__ */ jsxs("ul", {
						className: "space-y-4 text-sm text-ivory/80",
						children: [
							/* @__PURE__ */ jsxs("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ jsx(MapPin, {
									size: 16,
									className: "text-gold mt-0.5 shrink-0"
								}), " DD 7, Salt Lake Road, Sector 1, Bidhannagar, Kolkata 700064"]
							}),
							/* @__PURE__ */ jsxs("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ jsx(Phone, {
									size: 16,
									className: "text-gold mt-0.5 shrink-0"
								}), " +91 062903 45033"]
							}),
							/* @__PURE__ */ jsxs("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ jsx(Mail, {
									size: 16,
									className: "text-gold mt-0.5 shrink-0"
								}), " hello@sapodilla.co.in"]
							})
						]
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("p", {
							className: "eyebrow mb-5",
							children: "Hours"
						}),
						/* @__PURE__ */ jsxs("ul", {
							className: "space-y-2 text-sm text-ivory/80",
							children: [
								/* @__PURE__ */ jsxs("li", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "Mon — Thu" }), /* @__PURE__ */ jsx("span", { children: "12 — 11 PM" })]
								}),
								/* @__PURE__ */ jsxs("li", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "Fri — Sat" }), /* @__PURE__ */ jsx("span", { children: "12 — 12 AM" })]
								}),
								/* @__PURE__ */ jsxs("li", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ jsx("span", { children: "Sunday" }), /* @__PURE__ */ jsx("span", { children: "12 — 11:30 PM" })]
								})
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-8 flex gap-4",
							children: socialLinks.map(({ icon: Icon, href, label }) => /* @__PURE__ */ jsx("a", {
								href,
								target: "_blank",
								rel: "noopener noreferrer",
								"aria-label": label,
								className: "flex h-10 w-10 bg- items-center justify-center rounded-full border border-gold/30 text-ivory/70 transition-all hover:border-gold hover:text-gold",
								children: /* @__PURE__ */ jsx(Icon, { size: 18 })
							}, label))
						})
					] })
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 text-xs text-muted-foreground md:flex-row",
				children: [/* @__PURE__ */ jsxs("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Sapodilla. All rights reserved."
				] }), /* @__PURE__ */ jsx("p", {
					className: "tracking-[0.3em] uppercase text-[0.65rem]",
					children: "Savor the Spirit of Asia"
				})]
			})]
		})]
	});
}
//#endregion
//#region src/components/SmoothScroll.tsx
gsap.registerPlugin(ScrollTrigger);
function SmoothScroll({ children }) {
	useEffect(() => {
		const lenis = new Lenis({
			duration: 1.25,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true
		});
		lenis.on("scroll", ScrollTrigger.update);
		gsap.ticker.add((time) => {
			lenis.raf(time * 1e3);
		});
		gsap.ticker.lagSmoothing(0);
		return () => {
			lenis.off("scroll", ScrollTrigger.update);
			gsap.ticker.remove((time) => lenis.raf(time * 1e3));
			lenis.destroy();
		};
	}, []);
	return /* @__PURE__ */ jsx(Fragment, { children });
}
//#endregion
//#region src/routes/_site.tsx?tsr-split=component
function SiteLayout() {
	return /* @__PURE__ */ jsx(SmoothScroll, { children: /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ jsx(Navbar, {}),
			/* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(Outlet, {}) }),
			/* @__PURE__ */ jsx(Footer, {})
		]
	}) });
}
//#endregion
export { SiteLayout as component };
