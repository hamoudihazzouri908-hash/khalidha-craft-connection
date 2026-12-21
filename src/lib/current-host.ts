import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/** The hostname of the page being served: from the request on the server, from the address bar in the browser. */
export const currentHost = createIsomorphicFn()
  .server(() => new URL(getRequest().url).hostname)
  .client(() => window.location.hostname);
