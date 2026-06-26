/**
 * GRAVICS — Central content & image configuration.
 *
 * 👉 TO USE YOUR OWN PHOTOS (e.g. from @gravics.calisthenics):
 *    1. Drop your image files into the `public/images/` folder.
 *    2. Replace the URL strings below with e.g. "/images/your-file.jpg".
 *    All sections read their images from here, so this is the only file to edit.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u("1599058917212-d750089bc07e", 1600),
  heroMobile: u("1546483875-ad9014c88eba", 900),
  heroAccent: u("1583454110551-21f2fa2afe61", 900),
  about: u("1517836357463-d25dfeac3438", 1100),
  aboutSmall: u("1605296867304-46d5465a13f1", 700),
  transformationBefore: u("1571019613454-1cb2f99b2d8b", 900),
  transformationAfter: u("1594737625785-a6cbdabd333c", 900),
  transformationSubject: u("1583454110551-21f2fa2afe61", 1200),
  cta: u("1534438327276-14e5300c3a48", 1600),
  gallery: [
    u("1583454110551-21f2fa2afe61", 800),
    u("1599058917212-d750089bc07e", 800),
    u("1546483875-ad9014c88eba", 800),
    u("1517344884509-a0c97ec11bcc", 800),
    u("1571019614242-c5c5dee9f50b", 800),
    u("1532384748853-8f54a8f476e2", 800),
    u("1567598508481-65985588e295", 800),
    u("1605296867304-46d5465a13f1", 800),
  ],
};

export const google = {
  rating: 4.7,
  reviews: 15,
  url: "https://www.google.com/search?q=Gravics+calisthenics+Janakpuri",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "About", href: "#about" },
  { label: "Transformations", href: "#transformations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export type Feature = { title: string; description: string; icon: string };

export const aboutFeatures: Feature[] = [
  {
    title: "Expert Coaching",
    description: "Certified calisthenics coaches guiding every rep with precision.",
    icon: "Dumbbell",
  },
  {
    title: "Bodyweight Strength",
    description: "Build raw, functional strength using nothing but your body.",
    icon: "Activity",
  },
  {
    title: "Mobility",
    description: "Unlock joints and ranges of motion for pain-free movement.",
    icon: "Move",
  },
  {
    title: "Nutrition Guidance",
    description: "Fuel your training with structured, sustainable nutrition.",
    icon: "Apple",
  },
  {
    title: "Community Support",
    description: "Train alongside a driven community that pushes you forward.",
    icon: "Users",
  },
];

export type Program = {
  title: string;
  description: string;
  icon: string;
  tag: string;
  featured?: boolean;
};

export const programs: Program[] = [
  {
    title: "Beginner Program",
    tag: "Foundation",
    description:
      "Master the fundamentals — push, pull, squat and core — with a structured 8-week path from zero to your first pull-up.",
    icon: "Sprout",
  },
  {
    title: "Intermediate Program",
    tag: "Progression",
    description:
      "Bridge to advanced skills with progressive overload, straight-bar dips, pistol squats and explosive power work.",
    icon: "TrendingUp",
  },
  {
    title: "Advanced Athlete",
    tag: "Elite",
    description:
      "Train muscle-ups, planche, front lever and handstands with periodized programming built for true mastery.",
    icon: "Trophy",
    featured: true,
  },
  {
    title: "Online Coaching",
    tag: "Remote",
    description:
      "Personalized programming, video form-checks and weekly accountability — coached from anywhere in the world.",
    icon: "Laptop",
  },
  {
    title: "Personal Coaching",
    tag: "1-on-1",
    description:
      "Dedicated face-to-face sessions with a coach who builds every workout around your goals and your body.",
    icon: "UserCheck",
  },
];

export const whyChooseUs: Feature[] = [
  { title: "Certified Coaches", description: "Internationally certified, competition-tested coaches.", icon: "BadgeCheck" },
  { title: "Personal Roadmap", description: "A custom progression plan mapped to your goals.", icon: "Map" },
  { title: "Progress Tracking", description: "Track strength, skills and body metrics over time.", icon: "LineChart" },
  { title: "Nutrition Support", description: "Macro guidance and meal frameworks that fit your life.", icon: "Salad" },
  { title: "Community Access", description: "A private community of athletes training together.", icon: "Users" },
  { title: "24×7 Guidance", description: "Direct coach access whenever you hit a wall.", icon: "Clock" },
];

export const stats = [
  { value: 500, suffix: "+", label: "Active Members" },
  { value: 95, suffix: "%", label: "Success Rate" },
  { value: 10, suffix: "+", label: "Professional Coaches" },
  { value: 8, suffix: "+", label: "Years Experience" },
];

export const transformationStats = [
  { value: 16, suffix: "kg", label: "Fat Lost" },
  { value: 12, suffix: "wks", label: "Timeframe" },
  { value: 1, suffix: "st", label: "Muscle-Up Unlocked" },
];

export const featuredTransformation = {
  name: "Arjun Mehta",
  role: "Pro member · 12 weeks",
  quote:
    "In 12 weeks I lost 16kg, got my first muscle-up, and completely changed how I see what my body can do. Gravics didn't just give me a workout — they gave me a system I'll use for life.",
  photo: images.transformationSubject,
  beforeLabel: "Week 0",
  afterLabel: "Week 12",
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Arjun Mehta",
    role: "Got his first muscle-up",
    quote:
      "I went from struggling with a single pull-up to clean muscle-ups in 5 months. The coaching is on another level — every session has a purpose.",
    rating: 5,
  },
  {
    name: "Sara Khan",
    role: "Lost 16kg",
    quote:
      "Gravics rebuilt my relationship with training. The nutrition support and accountability made the weight loss feel almost effortless.",
    rating: 5,
  },
  {
    name: "David Lin",
    role: "Unlocked the planche",
    quote:
      "The periodized programming for static holds is the best I've followed. Hit my first straddle planche after years of plateaus.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Online coaching client",
    quote:
      "Even coaching me remotely, my coach catches the tiniest form details on video. It genuinely feels personal every single week.",
    rating: 5,
  },
  {
    name: "Marcus Bell",
    role: "Handstand in 10 weeks",
    quote:
      "I'm 41 and finally holding a freestanding handstand. The mobility work alone changed how my whole body feels day to day.",
    rating: 5,
  },
  {
    name: "Aisha Rahman",
    role: "Front lever progress",
    quote:
      "The community keeps me showing up. Real athletes, zero ego, all support. Best decision I made for my training.",
    rating: 5,
  },
];

export type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    price: "₹1,499",
    period: "/month",
    description: "Perfect for beginners building their foundation.",
    cta: "Get Started",
    features: [
      "Structured beginner program",
      "Workout app access",
      "Community access",
      "Monthly progress check-in",
      "Form video library",
    ],
  },
  {
    name: "Pro",
    price: "₹2,999",
    period: "/month",
    description: "For dedicated athletes chasing real skills.",
    cta: "Join Pro",
    featured: true,
    features: [
      "Everything in Starter",
      "Personalized programming",
      "Weekly video form-checks",
      "Nutrition guidance",
      "Bi-weekly 1-on-1 calls",
      "Priority coach support",
    ],
  },
  {
    name: "Elite",
    price: "₹4,999",
    period: "/month",
    description: "Full white-glove coaching for mastery.",
    cta: "Go Elite",
    features: [
      "Everything in Pro",
      "Dedicated personal coach",
      "Unlimited 1-on-1 sessions",
      "Custom nutrition plan",
      "24×7 direct messaging",
      "Skill-specialization track",
    ],
  },
];

export const faqs = [
  {
    q: "Do I need any prior experience to start?",
    a: "Not at all. Our Beginner Program assumes zero experience and builds you from the ground up — your first pull-up, dip and clean push-up are all part of the journey.",
  },
  {
    q: "Do I need a gym or special equipment?",
    a: "A pull-up bar and floor space are enough to start. Many of our athletes train at outdoor calisthenics parks or at home. We adapt the program to whatever you have.",
  },
  {
    q: "How is online coaching different from a generic app?",
    a: "Your program is written for you and adjusted every week based on your video form-checks and progress. You also get direct access to your coach — it's real coaching, not an automated plan.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most members feel stronger within 2–3 weeks and see clear visual and skill changes by week 8–12. Your roadmap sets realistic, measurable milestones from day one.",
  },
  {
    q: "Can I switch or cancel my plan?",
    a: "Yes. You can upgrade, downgrade or cancel anytime from your member dashboard — no lock-in contracts, ever.",
  },
];

export const contact = {
  email: "gravics.calisthenics@gmail.com",
  phone: "+91 87997 95821",
  address: "C-2/20, C-2 Block, Janakpuri, New Delhi, Delhi 110058",
  mapQuery: "Gravics calisthenics, C-2 Block, Janakpuri, New Delhi 110058",
  hours: "Open Daily · Closes 11:00 PM",
};

const whatsappDigits = contact.phone.replace(/\D/g, "");

export const whatsapp = {
  phone: "8799795821",
  href: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hi Gravics! I'd like to know more about your coaching programs.",
  )}`,
  label: "Chat on WhatsApp",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/gravics.calisthenics/", icon: "Instagram" },
  { label: "YouTube", href: "#", icon: "Youtube" },
  { label: "Facebook", href: "#", icon: "Facebook" },
  { label: "Twitter", href: "#", icon: "Twitter" },
];

export const goals = [
  "First Pull-Up",
  "Muscle-Up",
  "Planche",
  "Front Lever",
  "Handstand",
  "Fat Loss",
  "Build Muscle",
  "General Strength",
];
