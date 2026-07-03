import { t as restaurant_default } from "./restaurant-C-RXxP4z.js";
import { n as sushi_default, t as bao_default } from "./bao-B3bV1wZK.js";
import { a as dimsum_default, i as thai_default, r as cocktail_default, t as dessert_default } from "./dessert-CgpaHeya.js";
import { t as Introduction_default } from "./Introduction-ByU634ri.js";
import { n as RevealText, t as FadeUp } from "./RevealText-XoPAnndk.js";
import { i as google_default, n as swiggy_default, r as Zomato_default, t as about_default } from "./about-BzyCXmcu.js";
import { t as hero_default } from "./hero-sK8Bx3-4.js";
import { t as dessert1_default } from "./dessert1-BeAGwpcB.js";
import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
//#region src/assets/Gallery/sushi1.jpg
var sushi1_default = "/assets/sushi1-CHb0CFx2.jpg";
//#endregion
//#region src/assets/Gallery/customer1.jpg
var customer1_default = "/assets/customer1-fjED6npo.jpg";
//#endregion
//#region src/assets/Gallery/customer2.jpg
var customer2_default = "/assets/customer2-F1KOBXhO.jpg";
//#endregion
//#region src/assets/Gallery/chef.jpg
var chef_default = "/assets/chef-DXbwMuNt.jpg";
//#endregion
//#region src/assets/Gallery/crap.jpg
var crap_default = "/assets/crap-C8vQmAVi.jpg";
//#endregion
//#region src/assets/Gallery/food1.jpg
var food1_default = "/assets/food1-BRq_07Jt.jpg";
//#endregion
//#region src/components/GoldParticles.tsx
function GoldParticles({ count = 40 }) {
	const ref = useRef(null);
	useEffect(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let raf = 0;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const resize = () => {
			canvas.width = canvas.offsetWidth * dpr;
			canvas.height = canvas.offsetHeight * dpr;
		};
		resize();
		window.addEventListener("resize", resize);
		const particles = Array.from({ length: count }, () => ({
			x: Math.random() * canvas.width,
			y: Math.random() * canvas.height,
			r: (Math.random() * 1.6 + .4) * dpr,
			vx: (Math.random() - .5) * .15 * dpr,
			vy: -(Math.random() * .25 + .05) * dpr,
			a: Math.random() * .6 + .2
		}));
		const tick = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			particles.forEach((p) => {
				p.x += p.vx;
				p.y += p.vy;
				if (p.y < -10) {
					p.y = canvas.height + 10;
					p.x = Math.random() * canvas.width;
				}
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(212, 175, 55, ${p.a})`;
				ctx.shadowBlur = 12;
				ctx.shadowColor = "rgba(212, 175, 55, 0.8)";
				ctx.fill();
			});
			raf = requestAnimationFrame(tick);
		};
		tick();
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, [count]);
	return /* @__PURE__ */ jsx("canvas", {
		ref,
		className: "pointer-events-none absolute inset-0 h-full w-full",
		"aria-hidden": true
	});
}
//#endregion
//#region src/assets/hookah.png
var hookah_default = "/assets/hookah-BnbqtW6h.png";
//#endregion
//#region src/assets/kabab.jpg
var kabab_default = "/assets/kabab-IMNTuDPi.jpg";
//#endregion
//#region src/components/HookahOrbit.tsx
gsap.registerPlugin(ScrollTrigger);
var CARDS = [
	{
		img: dessert1_default,
		label: "Artisan Desserts",
		tag: "Desserts"
	},
	{
		img: cocktail_default,
		label: "Signature Cocktails",
		tag: "Bar"
	},
	{
		img: sushi_default,
		label: "Sushi Platter",
		tag: "Japanese"
	},
	{
		img: restaurant_default,
		label: "Luxury Lounge",
		tag: "Ambience"
	},
	{
		img: kabab_default,
		label: "Charcoal Kebabs",
		tag: "Grill"
	},
	{
		img: Introduction_default,
		label: "Elegant Interiors",
		tag: "Restaurant"
	},
	{
		img: dimsum_default,
		label: "Steamed Dim Sum",
		tag: "Asian"
	},
	{
		img: dessert1_default,
		label: "Sweet Indulgence",
		tag: "Signature"
	},
	{
		img: bao_default,
		label: "Handcrafted Bao",
		tag: "Street Bites"
	},
	{
		img: thai_default,
		label: "Authentic Thai",
		tag: "Cuisine"
	}
];
var ORBIT_RADIUS = 420;
var yOffset = [
	-140,
	-70,
	60,
	150,
	90,
	-20,
	-110,
	40,
	120,
	-50
];
function HookahOrbit() {
	const sectionRef = useRef(null);
	const sceneRef = useRef(null);
	const orbitRef = useRef(null);
	const cardsRef = useRef([]);
	const hookahRef = useRef(null);
	const scrollRotRef = useRef(0);
	useEffect(() => {
		const section = sectionRef.current;
		const orbit = orbitRef.current;
		if (!section || !orbit) return;
		const ctx = gsap.context(() => {
			const state = { rot: 0 };
			gsap.to(state, {
				rot: 448,
				ease: "none",
				scrollTrigger: {
					trigger: section,
					start: "top top",
					end: "+=360%",
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true,
					onUpdate: () => {
						scrollRotRef.current = state.rot;
					}
				}
			});
		}, section);
		return () => ctx.revert();
	}, []);
	useEffect(() => {
		const scene = sceneRef.current;
		const orbit = orbitRef.current;
		if (!scene || !orbit) return;
		let raf = 0;
		let currentRotation = 0;
		const cardCount = CARDS.length;
		const angleStep = 360 / cardCount;
		const tick = () => {
			currentRotation += (scrollRotRef.current - currentRotation) * .08;
			orbit.style.transform = `translate(-50%, -50%) rotateY(${currentRotation}deg)`;
			const yawRad = currentRotation * Math.PI / 180;
			for (let i = 0; i < cardCount; i++) {
				const el = cardsRef.current[i];
				if (!el) continue;
				const a = i * angleStep * Math.PI / 180 + yawRad;
				const depth = Math.cos(a);
				const norm = (depth + 1) / 2;
				const dynamicRadius = ORBIT_RADIUS - (1 - norm) * 80;
				const blur = (1 - norm) * 6;
				const opacity = .35 + norm * .65;
				const staticScale = (1400 - depth * dynamicRadius) / 1400;
				el.style.setProperty("--orbit-scale", String(staticScale));
				el.style.setProperty("--orbit-blur", `${blur}px`);
				el.style.setProperty("--orbit-opacity", String(opacity));
				if (depth > 0) el.style.zIndex = String(200 + Math.round(depth * 100));
				else el.style.zIndex = String(Math.round(depth * 100));
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, []);
	return /* @__PURE__ */ jsxs("section", {
		ref: sectionRef,
		className: "relative h-screen w-full overflow-hidden bg-background ",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "pointer-events-none absolute inset-0 opacity-80 ",
				style: { background: "var(--gradient-radial-glow)" },
				"aria-hidden": true
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "pointer-events-none absolute left-0 right-0 top-10 z-20 mx-auto max-w-350 px-6 text-center lg:top-16 lg:px-12 ",
				children: [/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "◆ Hookah Lounge"
				}) }), /* @__PURE__ */ jsx(RevealText, {
					as: "h2",
					className: "mt-4 font-display text-4xl leading-[1.05] text-ivory lg:text-6xl",
					children: "Where Smoke Becomes an Art"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				ref: sceneRef,
				className: "absolute inset-0 flex items-center justify-center mt-48",
				style: {
					perspective: "1400px",
					perspectiveOrigin: "50% 50%"
				},
				children: [
					/* @__PURE__ */ jsx("div", {
						ref: orbitRef,
						className: "absolute left-1/2 top-1/2 z-10 w-0 h-0 will-change-transform",
						style: {
							transform: "translate(-50%, -50%)",
							transformStyle: "preserve-3d"
						},
						children: CARDS.map((card, i) => {
							const angle = i / CARDS.length * 360;
							return /* @__PURE__ */ jsx("div", {
								ref: (el) => {
									if (el) cardsRef.current[i] = el;
								},
								className: "orbit-card absolute left-0 top-0",
								style: {
									transform: `
                    translateY(${yOffset[i]}px)
                    rotateY(${angle}deg)
                    translateZ(${ORBIT_RADIUS}px)
                  `,
									transformStyle: "preserve-3d"
								},
								children: /* @__PURE__ */ jsxs("div", {
									className: "orbit-card__inner glass-card relative h-70 w-50 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl ring-1 ring-gold/25 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]",
									children: [
										/* @__PURE__ */ jsx("img", {
											src: card.img,
											alt: card.label,
											loading: "lazy",
											className: "h-full w-full object-cover"
										}),
										/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-linear-to-t from-background/85 via-background/10 to-transparent" }),
										/* @__PURE__ */ jsx("div", {
											className: "pointer-events-none absolute inset-0 opacity-60 mix-blend-screen",
											style: { background: "linear-gradient(120deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0) 65%, rgba(212,175,55,0.12) 100%)" }
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "absolute inset-x-0 bottom-0 p-4",
											children: [/* @__PURE__ */ jsx("p", {
												className: "font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold",
												children: card.tag
											}), /* @__PURE__ */ jsx("p", {
												className: "mt-1 font-display text-lg leading-tight text-ivory",
												children: card.label
											})]
										}),
										/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-ivory/10" })
									]
								})
							}, card.label);
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "pointer-events-none absolute left-1/2 top-1/2 z-1 -translate-x-1/2 -translate-y-1/2 select-none",
						children: /* @__PURE__ */ jsx(motion.img, {
							ref: hookahRef,
							src: hookah_default,
							alt: "Luxury hookah",
							loading: "lazy",
							initial: {
								opacity: 0,
								y: 40
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								margin: "-20%"
							},
							transition: {
								duration: 1.2,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "h-[78vh] max-h-170 w-auto",
							style: { filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.7)) drop-shadow(0 0 50px rgba(212,175,55,0.25))" }
						})
					}),
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": true,
						className: "pointer-events-none absolute left-1/2 top-1/2 z-20 h-30 w-30 -translate-x-1/2 rounded-full",
						style: {
							transform: "translate(-50%, -310%)",
							background: "radial-gradient(circle, rgba(255,170,80,0.55) 0%, rgba(255,120,40,0.2) 35%, transparent 70%)",
							filter: "blur(8px)"
						}
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "pointer-events-none absolute inset-0 z-40",
				style: { background: "radial-gradient(ellipse at center, transparent 55%, rgba(5,5,5,0.85) 100%)" },
				"aria-hidden": true
			}),
			/* @__PURE__ */ jsx("style", { children: `
        .orbit-card__inner {
          transform: scale(var(--orbit-scale, 1));
          filter: blur(var(--orbit-blur, 0px));
          opacity: var(--orbit-opacity, 1);
          transition: filter 120ms linear, opacity 120ms linear;
          backdrop-filter: blur(8px);
          background: color-mix(in oklab, var(--card) 60%, transparent);
        }
      ` })
		]
	});
}
//#endregion
//#region src/routes/_site.index.tsx?tsr-split=component
var testimonials = [
	{
		name: "Arjun Sen",
		review: "An exceptional dining experience. Every dish was beautifully presented and full of authentic flavours. The ambience is simply stunning."
	},
	{
		name: "Priya Mukherjee",
		review: "Without a doubt one of Kolkata's finest Pan-Asian restaurants. Impeccable service, elegant interiors and unforgettable food."
	},
	{
		name: "Rahul Das",
		review: "Perfect for anniversaries and celebrations. The staff went above and beyond to make our evening special."
	},
	{
		name: "Sneha Roy",
		review: "The sushi and dim sum were outstanding. Every visit feels luxurious without being overwhelming."
	}
];
var experiences = [
	{
		title: "Sushi",
		tag: "Edomae craft",
		img: sushi_default
	},
	{
		title: "Bao Buns",
		tag: "Hand-folded",
		img: bao_default
	},
	{
		title: "Dim Sum",
		tag: "Steam & smoke",
		img: dimsum_default
	},
	{
		title: "Thai Specialties",
		tag: "Bold spice",
		img: thai_default
	},
	{
		title: "Desserts",
		tag: "Sweet indulgence",
		img: dessert_default
	},
	{
		title: "Signature Cocktails",
		tag: "Liquid theatre",
		img: cocktail_default
	}
];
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
function Home() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx(Introduction, {}),
		/* @__PURE__ */ jsx(HorizontalExperience, {}),
		/* @__PURE__ */ jsx(AmbiencePreview, {}),
		/* @__PURE__ */ jsx(HookahOrbit, {}),
		/* @__PURE__ */ jsx(ReservationCTA, {}),
		/* @__PURE__ */ jsx(About, {})
	] });
}
function Hero() {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
	const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
	const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
	return /* @__PURE__ */ jsxs("section", {
		ref,
		className: "relative h-[65vh] min-h-[380px] sm:h-[65vh] lg:h-[80vh] lg:min-h-[560px] w-full overflow-hidden",
		children: [
			/* @__PURE__ */ jsxs(motion.div, {
				style: {
					scale,
					y
				},
				className: "absolute inset-0",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: hero_default,
						alt: "Sapodilla restaurant",
						width: 1920,
						height: 1280,
						className: "absolute inset-0 h-full w-full object-cover object-center md:object-center"
					}),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-linear-to-b from-background/60 via-background/30 to-background" }),
					/* @__PURE__ */ jsx("div", {
						className: "absolute inset-0",
						style: { background: "var(--gradient-radial-glow)" }
					})
				]
			}),
			/* @__PURE__ */ jsx(GoldParticles, { count: 50 }),
			/* @__PURE__ */ jsxs(motion.div, {
				style: { opacity },
				className: "relative z-10 mx-auto flex h-full max-w-350 flex-col items-start justify-center px-6 lg:px-12",
				children: [
					/* @__PURE__ */ jsx(RevealText, {
						as: "h1",
						className: "md:text-[110px] text-5xl  text-[#e1af4a]",
						children: "Sapodilla"
					}),
					/* @__PURE__ */ jsx(motion.p, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .5,
							duration: .5
						},
						className: "mt-8 max-w-xl text-base leading-relaxed text-ivory/75 lg:text-lg",
						children: "An extraordinary Asian fine dining experience — where authentic flavors, cinematic ambiance and quiet luxury meet in the heart of Kolkata."
					}),
					/* @__PURE__ */ jsx(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .75,
							duration: .75
						},
						className: "mt-10 flex flex-wrap items-center gap-5",
						children: /* @__PURE__ */ jsxs(Link, {
							to: "/reservations",
							className: "group relative inline-flex items-center gap-3 overflow-hidden bg-gold px-8 py-4 text-[0.78rem] uppercase tracking-[0.3em] text-background",
							children: [
								/* @__PURE__ */ jsx("span", { className: "absolute inset-0 translate-y-full bg-ivory transition-transform duration-500 group-hover:translate-y-0" }),
								/* @__PURE__ */ jsx("span", {
									className: "relative",
									children: "Reserve a Table"
								}),
								/* @__PURE__ */ jsx(ArrowRight, {
									size: 16,
									className: "relative"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ jsx(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: { delay: 2 },
				className: "absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-ivory/60"
			})
		]
	});
}
function Introduction() {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
	return /* @__PURE__ */ jsx("section", {
		ref,
		className: "relative py-32 lg:py-48",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-350 gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12",
			children: [/* @__PURE__ */ jsx("div", {
				className: "relative overflow-hidden rounded-2xl",
				children: /* @__PURE__ */ jsx(motion.div, {
					style: { scale: imgScale },
					className: "w-full ",
					children: /* @__PURE__ */ jsx("img", {
						src: Introduction_default,
						alt: "Interior",
						loading: "lazy",
						className: "h-full w-full  "
					})
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col justify-center",
				children: [
					/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "◆ Plan Your Visit"
					}) }),
					/* @__PURE__ */ jsx(RevealText, {
						as: "h2",
						className: "mt-6 font-display text-5xl leading-[1.05] text-ivory lg:text-7xl",
						children: "Experience Sapodilla"
					}),
					/* @__PURE__ */ jsxs(FadeUp, {
						delay: .2,
						children: [/* @__PURE__ */ jsx("span", { className: "gold-divider mt-8 block" }), /* @__PURE__ */ jsx("p", {
							className: "mt-8 max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg",
							children: "Sapodilla is a multi-cuisine luxury Asian restaurant in Kolkata, offering a curated menu of Asian cuisine. With elegant décor and personalized service, we deliver an exquisite dining experience for those seeking sophistication and exceptional flavors."
						})]
					}),
					/* @__PURE__ */ jsx(FadeUp, {
						delay: .35,
						className: "mt-10 grid grid-cols-2 gap-8 max-w-md",
						children: [["30+", "Curated dishes"], ["250+", "Delicious menus"]].map(([k, v]) => /* @__PURE__ */ jsxs("div", {
							className: "border-l border-gold/30 pl-4",
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-display text-3xl text-gold",
								children: k
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground",
								children: v
							})]
						}, v))
					}),
					/* @__PURE__ */ jsx("div", { className: "flex mt-2 items-center" })
				]
			})]
		})
	});
}
function HorizontalExperience() {
	const container = useRef(null);
	const track = useRef(null);
	useEffect(() => {
		if (!container.current || !track.current) return;
		const el = track.current;
		const ctx = gsap.context(() => {
			const distance = () => el.scrollWidth - window.innerWidth;
			gsap.to(el, {
				x: () => -distance(),
				ease: "none",
				scrollTrigger: {
					trigger: container.current,
					start: "top top",
					end: () => `+=${distance()}`,
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true
				}
			});
		}, container);
		return () => ctx.revert();
	}, []);
	return /* @__PURE__ */ jsxs("section", {
		ref: container,
		className: "relative overflow-hidden bg-background",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "absolute top-1 left-0 right-0 z-10 mx-auto max-w-350 px-6 lg:px-12",
			children: [/* @__PURE__ */ jsx("span", {
				className: "eyebrow",
				children: "◆ Sapodilla Favorites"
			}), /* @__PURE__ */ jsx("h2", {
				className: "mt-3 font-display text-4xl text-ivory lg:text-6xl",
				children: "Explore Our Signature Collections"
			})]
		}), /* @__PURE__ */ jsx("div", {
			ref: track,
			className: "flex h-screen items-center gap-8 px-[8vw] pt-32 will-change-transform rounded-2xl ",
			children: experiences.map((e, i) => /* @__PURE__ */ jsxs("div", {
				className: "group relative h-[68vh] w-[80vw] shrink-0 overflow-hidden lg:w-[42vw] rounded-2xl",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: e.img,
						alt: e.title,
						loading: "lazy",
						className: "h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 "
					}),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" }),
					/* @__PURE__ */ jsxs("div", {
						className: "absolute inset-0 flex flex-col justify-end p-8 lg:p-12",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "font-mono text-xs text-gold",
								children: [
									"0",
									i + 1,
									" / 0",
									experiences.length
								]
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-3 font-display text-4xl text-ivory lg:text-6xl",
								children: e.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm uppercase tracking-[0.25em] text-ivory/60",
								children: e.tag
							})
						]
					})
				]
			}, e.title))
		})]
	});
}
function About() {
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
function AmbiencePreview() {
	return /* @__PURE__ */ jsx("section", {
		className: "py-32 lg:py-48",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-350 px-6 lg:px-12",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end justify-between gap-6",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "◆ Ambience"
				}) }), /* @__PURE__ */ jsx(RevealText, {
					as: "h2",
					className: "mt-6 font-display text-3xl leading-[1.05] text-ivory lg:text-5xl",
					children: "A room that breathes"
				})] }), /* @__PURE__ */ jsxs(Link, {
					to: "/gallery",
					className: "group inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-gold",
					children: ["View Full Gallery ", /* @__PURE__ */ jsx(ArrowRight, {
						size: 16,
						className: "transition-transform group-hover:translate-x-1"
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:auto-rows-[240px] lg:gap-4",
				children: [
					{
						img: chef_default,
						span: "lg:row-span-2"
					},
					{
						img: customer1_default,
						span: ""
					},
					{
						img: crap_default,
						span: ""
					},
					{
						img: sushi1_default,
						span: "lg:row-span-2"
					},
					{
						img: food1_default,
						span: ""
					},
					{
						img: customer2_default,
						span: ""
					}
				].map((t, i) => /* @__PURE__ */ jsxs(FadeUp, {
					delay: i * .05,
					className: `group relative overflow-hidden ${t.span}`,
					children: [
						/* @__PURE__ */ jsx("img", {
							src: t.img,
							alt: "",
							loading: "lazy",
							className: "h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
						}),
						/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-background/0 transition-colors duration-500 group-hover:bg-gold/10" }),
						/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 ring-0 ring-gold/0 transition-all duration-500 group-hover:ring-1 group-hover:ring-gold/40" })
					]
				}, i))
			})]
		})
	});
}
function Testimonials() {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden py-28 lg:py-40",
		children: [/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_top,#d4af3720,transparent_60%)]" }), /* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-7xl px-6 lg:px-12",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "◆ Testimonials"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-6 font-display text-4xl text-ivory lg:text-6xl",
						children: "Every Visit Leaves a Story"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-6 max-w-2xl text-lg text-muted-foreground",
						children: "Discover why guests return to Sapodilla for memorable dining, celebrations and exceptional hospitality."
					})
				]
			}), /* @__PURE__ */ jsx(Swiper, {
				modules: [Autoplay, Pagination],
				spaceBetween: 30,
				slidesPerView: 1,
				speed: 900,
				loop: true,
				autoplay: {
					delay: 3500,
					disableOnInteraction: false
				},
				pagination: { clickable: true },
				breakpoints: {
					768: { slidesPerView: 2 },
					1200: { slidesPerView: 3 }
				},
				className: "mt-20 pb-14 [&_.swiper-pagination-bullet]:!bg-gold/30 [&_.swiper-pagination-bullet-active]:!bg-gold",
				children: testimonials.map((item) => /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsxs("div", {
					className: "group h-full rounded-3xl border border-gold/20 bg-card/70 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_20px_60px_rgba(212,175,55,.12)]",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "flex gap-1",
							children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, {
								size: 18,
								className: "fill-gold text-gold"
							}, i))
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-8 text-lg leading-8 text-muted-foreground",
							children: [
								"\"",
								item.review,
								"\""
							]
						}),
						/* @__PURE__ */ jsx("div", { className: "mt-10 h-px bg-gold/20" }),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-6",
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-display text-2xl text-ivory",
								children: item.name
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm uppercase tracking-[0.25em] text-gold",
								children: "Verified Guest"
							})]
						})
					]
				}) }, item.name))
			})]
		})]
	});
}
function ReservationCTA() {
	const ref = useRef(null);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const onMove = (e) => {
			const r = el.getBoundingClientRect();
			const x = (e.clientX - r.left) / r.width * 100;
			const y = (e.clientY - r.top) / r.height * 100;
			el.style.setProperty("--mx", `${x}%`);
			el.style.setProperty("--my", `${y}%`);
		};
		el.addEventListener("mousemove", onMove);
		return () => el.removeEventListener("mousemove", onMove);
	}, []);
	return /* @__PURE__ */ jsx("section", {
		className: "py-32 lg:py-48",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-350 px-6 lg:px-12",
			children: /* @__PURE__ */ jsxs("div", {
				ref,
				className: "glass-card relative overflow-hidden  p-12 text-center lg:p-24 rounded-2xl",
				style: { backgroundImage: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), oklch(0.78 0.13 82 / 0.18), transparent 60%)" },
				children: [/* @__PURE__ */ jsx(GoldParticles, { count: 25 }), /* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "eyebrow",
							children: "◆ Reserve A Table"
						}),
						/* @__PURE__ */ jsx(RevealText, {
							as: "h2",
							className: "mx-auto mt-6 max-w-3xl font-display text-2xl md:text-4xl  md:leading-[1.05] text-ivory lg:text-7xl",
							children: "An Unforgettable Dining Experience Awaits"
						}),
						/* @__PURE__ */ jsxs(FadeUp, {
							delay: .2,
							children: [/* @__PURE__ */ jsx("p", {
								className: "mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg",
								children: "From intimate dinners to family celebrations, let us prepare an unforgettable Pan-Asian dining experience for you."
							}), /* @__PURE__ */ jsxs(Link, {
								to: "/reservations",
								className: "mt-12 inline-flex items-center gap-3 bg-gold px-10 py-5 text-[0.78rem] uppercase tracking-[0.3em] text-background transition-transform hover:scale-[1.02]",
								children: ["Reserve Now ", /* @__PURE__ */ jsx(ArrowRight, { size: 16 })]
							})]
						})
					]
				})]
			})
		})
	});
}
//#endregion
export { Testimonials, Home as component };
