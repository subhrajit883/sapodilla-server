import { t as logo_default } from "./logo-DFlMHU29.js";
import "./restaurant-C-RXxP4z.js";
import { useEffect } from "react";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import "lucide-react";
import "swiper/react";
import "swiper/modules";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
//#region src/styles.css?url
var styles_default = "/assets/styles-Ca11IR-5.css";
//#endregion
//#region src/lib/lovable-error-reporting.ts
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
//#endregion
//#region src/assets/cursor/chopstick.png
var chopstick_default = "/assets/chopstick-CfLLtCZl.png";
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	useEffect(() => {
		document.body.style.cursor = `url(${chopstick_default}) 8 8, auto`;
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	useEffect(() => {
		if (error.message?.includes("removeChild")) {
			reset();
			return;
		}
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$8 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Sapodilla — An Extraordinary Asian Fine Dining Experience" },
			{
				name: "description",
				content: "Sapodilla is a luxury Asian fine dining destination in Kolkata — cinematic ambiance, signature sushi, dim sum, and craft cocktails."
			},
			{
				name: "author",
				content: "Sapodilla"
			},
			{
				property: "og:title",
				content: "Sapodilla — Asian Fine Dining"
			},
			{
				property: "og:description",
				content: "An extraordinary Asian fine dining experience in the heart of Kolkata."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:site",
				content: "@Sapodilla"
			}
		],
		links: [
			{
				rel: "icon",
				href: logo_default
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$8.useRouteContext();
	return /* @__PURE__ */ jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ jsx(AnimatePresence, {
			mode: "wait",
			presenceAffectsLayout: false,
			children: /* @__PURE__ */ jsx(Outlet, {}, useRouter().state.location.pathname)
		})
	});
}
//#endregion
//#region src/routes/_site.tsx
var $$splitComponentImporter$7 = () => import("./_site-B8SA4NMn.js");
var Route$7 = createFileRoute("/_site")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
//#endregion
//#region src/routes/_site.index.tsx
var $$splitComponentImporter$6 = () => import("./_site.index-D1f3_EIw.js");
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrollTrigger);
var Route$6 = createFileRoute("/_site/")({
	head: () => ({ meta: [{ title: "Sapodilla — Asian Fine Dining Restaurant in Kolkata" }, {
		name: "description",
		content: "An extraordinary Asian fine dining experience — sushi, dim sum, bao, Thai and craft cocktails in cinematic ambiance."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
//#endregion
//#region src/routes/_site.reservations.tsx
var $$splitComponentImporter$5 = () => import("./_site.reservations-BP6JERT3.js");
var Route$5 = createFileRoute("/_site/reservations")({
	head: () => ({ meta: [{ title: "Reservations — Sapodilla" }, {
		name: "description",
		content: "Book your table at Sapodilla Kolkata. Reservations open four weeks in advance."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
//#endregion
//#region src/routes/_site.private-dining.tsx
var $$splitComponentImporter$4 = () => import("./_site.private-dining-B-eD47P7.js");
var Route$4 = createFileRoute("/_site/private-dining")({
	head: () => ({ meta: [{ title: "Private Dining — Sapodilla" }, {
		name: "description",
		content: "Book our private rooms, chef's table or full venue for your next event."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
//#endregion
//#region src/routes/_site.menu.tsx
var $$splitComponentImporter$3 = () => import("./_site.menu-Bv6BgTth.js");
var Route$3 = createFileRoute("/_site/menu")({
	head: () => ({ meta: [{ title: "Menu — Sapodilla" }, {
		name: "description",
		content: "Our curated menu of Asian fine dining, featuring sushi, dim sum, wok dishes and more."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
//#endregion
//#region src/routes/_site.gallery.tsx
var $$splitComponentImporter$2 = () => import("./_site.gallery-tdt7-pO0.js");
var Route$2 = createFileRoute("/_site/gallery")({
	head: () => ({ meta: [{ title: "Gallery — Sapodilla" }, {
		name: "description",
		content: "An immersive visual showcase of Sapodilla: food, interiors, cocktails, and events."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
//#endregion
//#region src/routes/_site.contact.tsx
var $$splitComponentImporter$1 = () => import("./_site.contact-D5P_yQsX.js");
var Route$1 = createFileRoute("/_site/contact")({
	head: () => ({ meta: [{ title: "Contact — Sapodilla" }, {
		name: "description",
		content: "Find us in Salt Lake, Kolkata. Reserve a table or reach out for inquiries."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
//#endregion
//#region src/routes/_site.about.tsx
var $$splitComponentImporter = () => import("./_site.about-3pxVhZz-.js");
var Route = createFileRoute("/_site/about")({
	head: () => ({ meta: [{ title: "About — Sapodilla" }, {
		name: "description",
		content: "The story, philosophy and people behind Sapodilla Kolkata."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
//#region src/routeTree.gen.ts
var SiteRoute = Route$7.update({
	id: "/_site",
	getParentRoute: () => Route$8
});
var SiteIndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => SiteRoute
});
var SiteReservationsRoute = Route$5.update({
	id: "/reservations",
	path: "/reservations",
	getParentRoute: () => SiteRoute
});
var SitePrivateDiningRoute = Route$4.update({
	id: "/private-dining",
	path: "/private-dining",
	getParentRoute: () => SiteRoute
});
var SiteMenuRoute = Route$3.update({
	id: "/menu",
	path: "/menu",
	getParentRoute: () => SiteRoute
});
var SiteGalleryRoute = Route$2.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => SiteRoute
});
var SiteContactRoute = Route$1.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => SiteRoute
});
var SiteRouteChildren = {
	SiteAboutRoute: Route.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => SiteRoute
	}),
	SiteContactRoute,
	SiteGalleryRoute,
	SiteMenuRoute,
	SitePrivateDiningRoute,
	SiteReservationsRoute,
	SiteIndexRoute
};
var rootRouteChildren = { SiteRoute: SiteRoute._addFileChildren(SiteRouteChildren) };
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
