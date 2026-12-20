/**
 * Partner offers shown at the bottom of the blog inline dock (BlogInteractiveDock).
 *
 * Every URL is a live ClickBank or Digistore24 affiliate link with aff=bizaito,
 * re-checked with curl before deploy (HTTP 200/307, no nowhitelist / errCode).
 * Each card carries an "Ad · Partner" label and rel="sponsored nofollow noopener".
 */
import type { DockDiagnostic, DockPartnerOffer } from "@/components/BlogInteractiveDock";

export const partnerOffers: DockPartnerOffer[] = [
  {
    "id": "custom-keto-diet",
    "network": "ClickBank",
    "name": "Custom Keto Diet — personalized 8-week keto meal plan",
    "line": "A digital meal-plan service sold through ClickBank that builds an 8-week low-carb plan from a short questionnaire. A structured plan can make the calorie deficit you calculated easier to keep.",
    "cta": "See the Custom Keto Diet plan",
    "url": "https://hop.clickbank.net/?affiliate=bizaito&vendor=KETOCREAT",
    "priceNote": "ClickBank-listed digital product — confirm the current price and refund terms on the offer page.",
    "disclosure": "Ad · Partner offer. We may earn a commission if you buy through this link at no extra cost to you. Digital meal plan sold by a third-party publisher; educational information only, no specific weight or health result is guaranteed. Talk with your clinician before starting a ketogenic diet, especially if you take diabetes or blood pressure medication.",
    "label": "Best Overall",
    "editorPick": true,
    "bestFor": "Readers who want a structured 8-week low-carb meal plan to make the calorie deficit easier to keep.",
    "skipIf": "Vegetarians, or anyone with a medical condition affecting diet — talk to a clinician first.",
    "objection": "It is a questionnaire-based meal plan, not medical or dietitian advice.",
    "ctaSoft": "See How It Works →",
    "refundNote": "Refund terms are set by the publisher — check the official refund policy on the offer page before buying. We do not promise any result."
  },
  {
    "id": "sugar-reset",
    "network": "Digistore24",
    "name": "The Sugar Reset — balanced blood sugar guide",
    "line": "A digital guide sold through Digistore24 about balancing blood sugar through daily habits and meals. General reading alongside the metabolic calculators on this site.",
    "cta": "See The Sugar Reset guide",
    "url": "https://sugarresetpage.netlify.app/?aff=bizaito",
    "priceNote": "Digistore24-listed digital guide — confirm the current price and refund terms on the offer page.",
    "disclosure": "Ad · Partner offer. We may earn a commission if you buy through this link at no extra cost to you. Digital guide sold by a third-party publisher; general education only, not medical advice.",
    "label": "Best for Beginners",
    "bestFor": "People who want general daily-habit reading around blood sugar and meals.",
    "skipIf": "Anyone looking for a clinical treatment plan for diabetes.",
    "objection": "It is a general digital guide — it does not replace your doctor's A1C targets.",
    "ctaSoft": "Check What's Inside →",
    "refundNote": "Refund terms are set by the publisher — check the official refund policy on the offer page before buying. We do not promise any result."
  }
];

/** 15-second match — 3 tabs (goal · experience · priority) → offer id. */
export const partnerDiagnostic: DockDiagnostic = {
  "tabs": [
    {
      "key": "goal",
      "label": "Your goal",
      "options": [
        {
          "label": "A structured meal plan to hold my deficit",
          "pick": "custom-keto-diet"
        },
        {
          "label": "General blood-sugar habit reading",
          "pick": "sugar-reset"
        },
        {
          "label": "Understand my calorie numbers",
          "pick": "custom-keto-diet"
        }
      ]
    },
    {
      "key": "exp",
      "label": "Your experience",
      "options": [
        {
          "label": "I have never followed a meal plan",
          "pick": "custom-keto-diet"
        },
        {
          "label": "I already watch carbs",
          "pick": "sugar-reset"
        },
        {
          "label": "I am a total beginner",
          "pick": "sugar-reset"
        }
      ]
    },
    {
      "key": "pri",
      "label": "Your priority",
      "options": [
        {
          "label": "Structure and weekly menus",
          "pick": "custom-keto-diet"
        },
        {
          "label": "Simple daily habits",
          "pick": "sugar-reset"
        },
        {
          "label": "Lowest cost",
          "pick": "sugar-reset"
        }
      ]
    }
  ]
};
