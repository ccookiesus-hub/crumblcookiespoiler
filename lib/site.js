// Shared site facts and structured data, reused on every page so search engines
// and AI tools see one consistent publisher and one consistent author.
export const SITE = "https://crumblcookiespoiler.com";
export const SITE_NAME = "Crumbl Cookie Spoiler";
export const CONTACT_EMAIL = "ccookiesus@gmail.com";
// Web3Forms access key. Web3Forms documents this as a public key meant for client-side forms.
export const WEB3FORMS_KEY = "4762e0de-cf90-4faa-9b31-812b33ee657c";

export const AUTHOR = {
  name: "Miles Leo",
  role: "Author & Editor",
  slug: "miles-leo",
  image: "/authors/miles-leo.webp",
  city: "Los Angeles, California",
};

export const orgLd = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: SITE_NAME,
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 512, height: 512 },
  email: CONTACT_EMAIL,
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE}/#miles-leo`,
  name: AUTHOR.name,
  jobTitle: AUTHOR.role,
  image: `${SITE}${AUTHOR.image}`,
  url: `${SITE}/about`,
  worksFor: { "@id": `${SITE}/#organization` },
  homeLocation: { "@type": "Place", name: AUTHOR.city },
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: SITE_NAME,
  description: "Independent fan site tracking Crumbl's weekly menu and spoilers.",
  publisher: { "@id": `${SITE}/#organization` },
  inLanguage: "en-US",
};
