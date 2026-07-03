import { n as RevealText, t as FadeUp } from "./RevealText-XoPAnndk.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/PageHero.tsx
function PageHero({ eyebrow, title, subtitle, image }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative h-[55vh] min-h-[380px] sm:h-[65vh] lg:h-[80vh] lg:min-h-[560px] w-full overflow-hidden",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: image,
				alt: "restaurant photo",
				className: "absolute inset-0 h-full w-full object-cover object-center md:object-center"
			}),
			/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-linear-to-b from-background/70 via-background/50 to-background" }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 mx-auto flex h-full max-w-350 flex-col items-start justify-end px-6 pb-24 lg:px-12 lg:pb-32",
				children: [
					/* @__PURE__ */ jsx(FadeUp, { children: /* @__PURE__ */ jsxs("span", {
						className: "eyebrow",
						children: ["◆ ", eyebrow]
					}) }),
					/* @__PURE__ */ jsx(RevealText, {
						as: "h1",
						className: "mt-6 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.95] text-ivory",
						children: title
					}),
					subtitle && /* @__PURE__ */ jsx(FadeUp, {
						delay: .3,
						children: /* @__PURE__ */ jsx("p", {
							className: "mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg",
							children: subtitle
						})
					})
				]
			})
		]
	});
}
//#endregion
export { PageHero as t };
