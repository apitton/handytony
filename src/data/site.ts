export const site = {
  name: 'Handy Tony',
  tagline: 'Your reliable independent handyman in East London',
  area: 'East London',
  email: 'tony@handytony.co.uk',
  phone: '07534 821 346',
  // tel: link needs the international, space-free format
  phoneHref: 'tel:+447534821346',
  checkatradeReviewUrl:
    'https://www.checkatrade.com/give-feedback/15014548?utm_source=members_area&utm_medium=link&utm_campaign=review_reminder&utm_content=ttr_id',
} as const

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const
