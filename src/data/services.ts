export interface Service {
  slug: string
  title: string
  short: string
  description: string
  image: string
  bullets: string[]
}

// Photos hotlinked from Unsplash (free to use under the Unsplash License).
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`

export const services: Service[] = [
  {
    slug: 'light-plumbing',
    title: 'Light Plumbing',
    short: 'Leaks, taps, toilets & more',
    description:
      'Dripping taps, running toilets, blocked traps, new washing machine or dishwasher connections — the everyday plumbing jobs that need doing properly without waiting weeks for a big firm.',
    image: img('photo-1542855368-ca6ea825bca2'),
    bullets: [
      'Tap, washer & valve replacement',
      'Toilet, cistern & syphon repairs',
      'Leak tracing and fixing',
      'Sink, waste & trap unblocking',
    ],
  },
  {
    slug: 'light-electrical',
    title: 'Light Electrical',
    short: 'Sockets, lights & fittings',
    description:
      'Swapping sockets and switches, hanging light fittings, fitting extractor fans and getting your smaller electrical jobs sorted safely and tidily.',
    image: img('photo-1544724569-5f546fd6f2b5'),
    bullets: [
      'Socket & switch replacement',
      'Light fittings & downlights',
      'Extractor fans',
      'Fault finding on small circuits',
    ],
  },
  {
    slug: 'painting-decorating',
    title: 'Painting & Decorating',
    short: 'Fresh walls, clean finish',
    description:
      'Interior and exterior painting, filling, sanding and prep, feature walls and full room refreshes — a neat, dust-conscious finish every time.',
    image: img('photo-1562259949-e8e7689d7828'),
    bullets: [
      'Interior & exterior painting',
      'Filling, sanding & prep work',
      'Feature walls',
      'Skirting, doors & trim',
    ],
  },
  {
    slug: 'appliance-commissioning',
    title: 'Appliance Install & Removal',
    short: 'Commissioning & decommissioning',
    description:
      'Installing and commissioning new appliances, and safely decommissioning and removing old ones — washing machines, dishwashers, cookers, ovens and hobs.',
    image: img('photo-1558618666-fcd25c85cd64'),
    bullets: [
      'Washing machine & dishwasher install',
      'Oven, hob & cooker fitting',
      'Safe disconnection & removal',
      'Testing & commissioning',
    ],
  },
  {
    slug: 'garden-decking',
    title: 'Garden & Decking',
    short: 'Outdoor jobs & decking',
    description:
      'Keeping your outdoor space in shape — decking builds and repairs, fencing, clearance, pressure washing and general garden maintenance.',
    image: img('photo-1734079692147-c6fc9438a2d0'),
    bullets: [
      'Decking build & repair',
      'Fence & gate repairs',
      'Pressure washing',
      'Clearance & general upkeep',
    ],
  },
  {
    slug: 'carpentry-cabinets',
    title: 'Carpentry & Cabinet Fixing',
    short: 'Flat-pack, shelves & doors',
    description:
      'Flat-pack assembly, cabinet and cupboard fixing, shelving, easing sticking doors and all the small joinery jobs around the home.',
    image: img('photo-1595428774223-ef52624120d2'),
    bullets: [
      'Flat-pack furniture assembly',
      'Cabinet & cupboard fixing',
      'Shelving & wall units',
      'Door easing & hinge repairs',
    ],
  },
  {
    slug: 'lock-replacement',
    title: 'Lock Replacement',
    short: 'Locks, handles & security',
    description:
      'Replacing worn or insecure locks, fitting new handles and latches, and improving the everyday security of your doors and windows.',
    image: img('photo-1585914641050-fa9883c4e21c'),
    bullets: [
      'Cylinder & mortice lock changes',
      'Handle & latch replacement',
      'Window lock fitting',
      'Security upgrades',
    ],
  },
  {
    slug: 'silicone-joints',
    title: 'Silicone Joint Replacement',
    short: 'Reseal baths, sinks & showers',
    description:
      'Old silicone gone mouldy, cracked or peeling away? I strip out the tired sealant and reseal baths, showers, basins, worktops and window frames with a crisp, watertight silicone joint that keeps damp out and looks like new.',
    image: img('photo-1584622650111-993a426fbf0a'),
    bullets: [
      'Bath, shower & basin reseals',
      'Kitchen worktop & sink joints',
      'Mould removal & fresh silicone',
      'Window & door frame sealing',
    ],
  },
  {
    slug: 'general-repairs',
    title: 'General Repairs & More',
    short: 'The odd jobs list',
    description:
      "If it's on your to-do list, chances are I can help. TV mounting, curtain rails, blinds, filling holes, minor tiling and all the little jobs that never quite get done.",
    image: img('photo-1504148455328-c376907d081c'),
    bullets: [
      'TV wall mounting',
      'Curtain rails & blinds',
      'Filling, patching & minor tiling',
      'That endless odd-jobs list',
    ],
  },
]
