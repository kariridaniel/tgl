export type ViewMode = 'stacked' | 'centered' | 'split';

export type NavItem = {
  label: string;
  href: string;
};

export type Listing = {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  tag: string;
  imageUrl: string;
};

export type LandCategory = 'All' | 'Residential' | 'Commercial' | 'Agricultural' | 'Waterfront' | 'Ranch';

export type TikTokVideo = {
  id: string;
  title: string;
  views: string;
  likes: string;
  comments: string;
  shares: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl?: string;
  category: string;
  location: string;
  plotId?: string;
  tiktokUrl: string;
  description: string;
};

export type LandPlot = {
  id: string;
  lotNumber: string;
  title: string;
  category: LandCategory;
  location: string;
  price: number;
  priceFormatted: string;
  sizeAcres: number;
  pricePerAcre: string;
  zoning: string;
  status: 'Available' | 'Under Contract' | 'Reserved' | 'Sold Out' | 'Completed';
  utilities: string[];
  terrain: string;
  roadAccess: string;
  description: string;
  imageUrl: string;
  coordinates: { x: number; y: number }; // Percentage offset for interactive plot map
  tikTokVideoUrl?: string;
  tikTokViews?: string;
  monthlyInstallment?: string;
  depositRequired?: string;
  siteVisitDays?: string;
};
