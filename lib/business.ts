import data from '@/data/business.json';
import offerData from '@/data/offers.json';

export type Branch = {
  id: string;
  name: string;
  phoneDisplay: string;
  phoneE164: string;
  opens: string;
  closes: string;
  mapsUrl: string | null;
  areaMapsUrl: string;
};

export const business = data;
export const branches: Branch[] = data.branches;

/** Branches that share a number are listed together. */
export const phones = [...new Set(branches.map((b) => b.phoneE164))].map((e164) => {
  const sharing = branches.filter((b) => b.phoneE164 === e164);
  return { e164, display: sharing[0]!.phoneDisplay, label: new Intl.ListFormat('en').format(sharing.map((b) => b.name)) };
});

export const offers = offerData.offers.filter((offer) => offer.publish);
