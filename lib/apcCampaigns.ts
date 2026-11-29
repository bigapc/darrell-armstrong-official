export type APCCampaign = {
  id: string;
  name: string;
  placement: "assistant_featured";
  status: "active" | "paused";
  headline: string;
  label: string;
  description: string;
  ctaLabel: string;
  href: string;
  disclosure: string;
  startsAt?: string | null;
  endsAt?: string | null;
};

export const apcCampaigns: APCCampaign[] = [
  {
    id: "apcdaily-pay-card-launch",
    name: "APCDaily Pay Card",
    placement: "assistant_featured",
    status: "active",
    headline: "Meet the APCDaily Pay Card",
    label: "Coming Soon",
    description:
      "A new APC concept is in development. Join the interest list for official announcements, product details, and launch updates.",
    ctaLabel: "Explore the concept",
    href: "/apcdaily-pay-card",
    disclosure:
      "Coming-soon concept only. It is not currently available to purchase, apply for, activate, or use. Details may change before launch.",
  },
];

export const activeAssistantCampaign = apcCampaigns.find(
  (campaign) =>
    campaign.placement === "assistant_featured" && campaign.status === "active"
);
