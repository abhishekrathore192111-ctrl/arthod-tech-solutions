import { ContactDetails, ServiceType } from './types';
import { Monitor, Smartphone, Video, Film, Briefcase } from 'lucide-react';

export const COMPANY_NAME = "Arthod Tech Solutions";

// 👇👇👇 PASTE YOUR GOOGLE SCRIPT WEB APP URL HERE 👇👇👇
export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxZ6VVw5oR6CPZkW0_6A8tMLyhTXCQ19h9p0K3yt1LpbiST5EltA3QRBBIgOvU7Rfp-qQ/exec";

export const CONTACT_INFO: ContactDetails = {
  phone: "7217898929",
  email: "abhishekrathore192111@gmail.com",
  address: "Om Sai Enclave, Chipiyana, Ghaziabad, UP – 201009",
  whatsapp: "917217898929"
};

export const SERVICES_LIST = [
  {
    id: 1,
    title: ServiceType.WEBSITE_DEVELOPMENT,
    description: "Custom, responsive, and SEO-optimized websites designed to convert visitors into customers.",
    icon: Monitor,
    image: "https://picsum.photos/id/1/800/600" 
  },
  {
    id: 2,
    title: ServiceType.SOCIAL_MEDIA_MARKETING,
    description: "Strategic campaigns to boost engagement, follower growth, and brand awareness across all platforms.",
    icon: Smartphone,
    image: "https://picsum.photos/id/3/800/600"
  },
  {
    id: 3,
    title: ServiceType.VIDEO_CREATION,
    description: "High-quality video production for ads, corporate storytelling, and social media content.",
    icon: Video,
    image: "https://picsum.photos/id/4/800/600"
  },
  {
    id: 4,
    title: ServiceType.VIDEO_EDITING,
    description: "Professional editing services to transform raw footage into polished, cinematic masterpieces.",
    icon: Film,
    image: "https://picsum.photos/id/5/800/600"
  },
  {
    id: 5,
    title: ServiceType.BRAND_BUILDING,
    description: "Comprehensive branding strategies to establish a strong, memorable identity in the market.",
    icon: Briefcase,
    image: "https://picsum.photos/id/6/800/600"
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    city: "Mumbai, Maharashtra",
    text: "Arthod Tech Solutions transformed our online presence. Their website development team is top-notch and delivered exactly what we needed within the timeline. Highly recommended!"
  },
  {
    id: 2,
    name: "Priya Sharma",
    city: "Bangalore, Karnataka",
    text: "Excellent social media marketing services! We saw a significant increase in engagement and leads within just a few months. Their team is very responsive and strategic."
  },
  {
    id: 3,
    name: "Amit Verma",
    city: "New Delhi",
    text: "The video editing quality is amazing. Professional, timely, and very creative work. They truly understand how to build a visual brand identity that stands out."
  },
  {
    id: 4,
    name: "Vikram Singh",
    city: "Jaipur, Rajasthan",
    text: "I was looking for a complete branding solution for my startup. Arthod Tech provided exceptional service from logo design to digital marketing. 5 stars!"
  }
];