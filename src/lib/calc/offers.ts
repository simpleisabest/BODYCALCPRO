import type { OfferId } from "./types";

export interface Offer {
  id: OfferId;
  name: string;
  vendor: string;
  network: "ClickBank" | "Digistore24";
  url: string;
  line: string;
  cta: string;
  priceNote?: string;
  /** Plain-language relationship line shown with the card. */
  disclosure: string;
}

export const disclosureShort =
  "Ad · Partner offer. If you buy through this link we may earn a commission at no extra cost to you.";

export const offers: Record<OfferId, Offer> = {
  mitolyn: {
    id: "mitolyn",
    name: "Mitolyn",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=mitolyn",
    line: "A metabolism-support capsule sold through ClickBank. The publisher's own page carries the details and the refund terms.",
    cta: "Open the Mitolyn offer page",
    disclosure: "Supplement sold by a third-party publisher. Not evaluated by the FDA; not intended to diagnose, treat, cure or prevent any disease.",
  },
  alpilean: {
    id: "alpilean",
    name: "Alpilean",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=alpilean",
    line: "A weight-management capsule sold as a multi-bottle offer through ClickBank. Public offer page only.",
    cta: "Open the Alpilean offer page",
    disclosure: "Supplement sold by a third-party publisher. No result is promised here; read the publisher's label and refund terms.",
  },
  teaburn: {
    id: "teaburn",
    name: "Tea Burn",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=teaburn",
    line: "A herbal tea powder marketed for metabolism, sold through ClickBank. Public offer page only.",
    cta: "Open the Tea Burn offer page",
    disclosure: "Supplement sold by a third-party publisher. Not evaluated by the FDA; not intended to diagnose, treat, cure or prevent any disease.",
  },
  leanbiome: {
    id: "leanbiome",
    name: "LeanBiome",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=leanbiome",
    line: "A gut-health capsule sold in a multi-bottle bundle through ClickBank. Public offer page only.",
    cta: "Open the LeanBiome offer page",
    disclosure: "Supplement sold by a third-party publisher. No result is promised here; check the label against your own medications.",
  },
  javaburn: {
    id: "javaburn",
    name: "Java Burn",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=javaburn",
    line: "A coffee-additive powder marketed for metabolism, sold through ClickBank. Public offer page only.",
    cta: "Open the Java Burn offer page",
    disclosure: "Supplement sold by a third-party publisher. Not evaluated by the FDA; not intended to diagnose, treat, cure or prevent any disease.",
  },
  gluco6: {
    id: "gluco6",
    name: "Gluco6",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=gluco6",
    line: "A blood-sugar support capsule sold as a multi-bottle offer through ClickBank. Public offer page only.",
    cta: "Open the Gluco6 offer page",
    disclosure:
      "Supplement sold by a third-party publisher. It is not a medicine and does not replace prescribed treatment. Talk to your doctor before adding any supplement.",
  },
  shedplans: {
    id: "shedplans",
    name: "Shed Plans — custom keto meal plan",
    vendor: "ClickBank",
    network: "ClickBank",
    url: "https://hop.clickbank.net/?affiliate=bizaito&vendor=shedplans",
    line: "A published custom meal-plan service that builds a low-carb plan around your numbers. Digital product, delivered by the publisher.",
    cta: "Open the Shed Plans page",
    disclosure: "Digital product sold by a third-party publisher. It is a meal plan, not medical or dietetic care.",
  },
  "sleep-hacking": {
    id: "sleep-hacking",
    name: "Sleep Hacking — Fall Asleep in 10 Minutes",
    vendor: "Digistore24",
    network: "Digistore24",
    url: "https://www.betterdailyguide.site/sleep-hacking#aff=bizaito",
    line: "A sleep-training program sold through Digistore24, listed at about $113.61 with the publisher's own 60-day refund terms.",
    cta: "Open the Sleep Hacking page",
    priceNote: "Publisher-listed price about $113.61; confirm on their page.",
    disclosure: "Digital program sold by a third-party publisher. It is educational material, not a diagnosis or treatment for a sleep disorder.",
  },
  "water-guide": {
    id: "water-guide",
    name: "Joseph's Well — water independence guide",
    vendor: "Digistore24",
    network: "Digistore24",
    url: "https://uswaterrevolution.com/#aff=bizaito",
    line: "A printed guide about household water supply and storage, sold through Digistore24 at about $78.41.",
    cta: "Open the Joseph's Well page",
    priceNote: "Publisher-listed price about $78.41 plus shipping; confirm on their page.",
    disclosure: "Physical book sold by a third-party publisher. It is general information, not a plumbing or water-safety certification.",
  },
  "garden-kit": {
    id: "garden-kit",
    name: "Medicinal Garden Kit",
    vendor: "Digistore24",
    network: "Digistore24",
    url: "https://medicinalseedkit.com/kit/#aff=bizaito",
    line: "A seed kit for growing herbs at home, sold through Digistore24 at about $68.51.",
    cta: "Open the Medicinal Garden Kit page",
    priceNote: "Publisher-listed price about $68.51 plus shipping; confirm on their page.",
    disclosure: "Physical product sold by a third-party publisher. Growing herbs is not a substitute for medical care.",
  },
};
