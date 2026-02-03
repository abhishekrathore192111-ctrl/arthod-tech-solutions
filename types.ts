export enum ServiceType {
  WEBSITE_DEVELOPMENT = 'Website Development',
  SOCIAL_MEDIA_MARKETING = 'Social Media Marketing',
  VIDEO_CREATION = 'Video Creation',
  VIDEO_EDITING = 'Video Editing',
  BRAND_BUILDING = 'Brand Building'
}

export interface ContactDetails {
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
}

export interface NavLink {
  name: string;
  path: string;
}