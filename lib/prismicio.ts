import * as prismic from "@prismicio/client";

export const repositoryName = process.env.NEXT_PUBLIC_PRISMIC_REPO_NAME || "kortfolio";

export const client = prismic.createClient(repositoryName, {
  accessToken: process.env.PRISMIC_ACCESS_TOKEN,
  routes: [
    { type: "page", path: "/" },
    { type: "page", path: "/:uid" },
    { type: "professional_page", path: "/professional" },
    { type: "kreative_page", path: "/kreative" },
  ],
});