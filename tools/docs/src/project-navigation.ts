import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const route = locals.starlightRoute;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  route.siteTitleHref = `${base}/${route.locale ?? "en"}/projects/`;
});
