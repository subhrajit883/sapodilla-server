import { jsx, jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region src/components/RevealText.tsx
function RevealText({ children, as: Tag = "h2", className = "", delay = 0 }) {
	if (typeof children === "string") {
		const words = children.split(" ");
		return /* @__PURE__ */ jsxs(Tag, {
			className,
			children: [/* @__PURE__ */ jsx("span", {
				className: "sr-only",
				children
			}), /* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				className: "inline-flex flex-wrap gap-x-[0.25em]",
				children: words.map((word, i) => /* @__PURE__ */ jsx("span", {
					className: "inline-block overflow-hidden align-bottom",
					children: /* @__PURE__ */ jsx(motion.span, {
						className: "inline-block",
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
							margin: "-10%"
						},
						transition: {
							duration: .9,
							delay: delay + i * .07,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						children: word
					})
				}, i))
			})]
		});
	}
	return /* @__PURE__ */ jsx(Tag, {
		className,
		children: /* @__PURE__ */ jsx(motion.span, {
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
				margin: "-10%"
			},
			transition: {
				duration: .9,
				delay,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			children
		})
	});
}
function FadeUp({ children, delay = 0, className = "" }) {
	return /* @__PURE__ */ jsx(motion.div, {
		initial: {
			opacity: 0,
			y: 30
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-10%"
		},
		transition: {
			duration: .9,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className,
		children
	});
}
//#endregion
export { RevealText as n, FadeUp as t };
