import { MapPin, Phone, Mail, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const SERVICES = [
  {
    id: 'residential',
    title: 'Residential Solar',
    description: 'Custom solar panel installations tailored to your home\'s energy needs and roof structure.',
    icon: 'Sun',
  },
  {
    id: 'commercial',
    title: 'Commercial Solar',
    description: 'Scalable solar solutions designed to reduce operational costs and meet sustainability goals for businesses.',
    icon: 'Building',
  },
  {
    id: 'battery',
    title: 'Battery Storage',
    description: 'Advanced energy storage systems to ensure power reliability and maximize your solar investment.',
    icon: 'Battery',
  },
  {
    id: 'audits',
    title: 'Energy Audits',
    description: 'Comprehensive energy assessments to identify efficiency opportunities and optimize your consumption.',
    icon: 'Activity',
  },
]

export const CONTACT_INFO = {
  address: '123 Solar Way, Austin, TX 78701',
  phone: '+1 (800) 786-3722',
  email: 'hello@sunfraa.com',
  hours: 'Mon-Fri 8am-6pm, Sat 9am-3pm',
}

export const SOCIAL_LINKS = [
  { platform: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { platform: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { platform: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { platform: 'Facebook', href: 'https://facebook.com', icon: Facebook },
]
