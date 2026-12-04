export const PREVIEW_TABS = ["home", "analytics", "wallets", "profile"] as const;

export type TPreviewTab = (typeof PREVIEW_TABS)[number];

export interface ILandingPhoneMockupProps {
  /** Scale the 402 × 874 point device screen with `[--phone-scale:<n>]`. */
  className?: string;
  priority?: boolean;
  tab?: TPreviewTab;
}
