import { Service, Doctor, Testimonial, GalleryCase } from '@/types';

export const services: Service[] = [
  {
    id: 's1',
    title: 'Dental Implants',
    slug: 'dental-implants',
    overview: 'Missing teeth affect more than just your smile — they can impact your bite, speech, jaw structure, and confidence. Dental implants are the gold standard in tooth replacement, offering a permanent, natural-looking, and fully functional solution.',
    bodyCopy: 'As a specialist Implantologist, Dr. Ajila Theresita provides end-to-end implant care — from detailed diagnostic planning to precise implant placement and final restoration. Each implant is designed to look, feel, and function like a natural tooth, restoring your ability to chew, speak, and smile with confidence.',
    whatWeOffer: [
      'Single tooth implants',
      'Multiple tooth implants',
      'Full-mouth implant rehabilitation',
      'Implant-supported crowns, bridges, and dentures',
      'Bone grafting for implant readiness (where required)'
    ],
    whoItsFor: 'Patients missing one or more teeth due to injury, decay, or gum disease, and those looking for a permanent alternative to removable dentures.',
    whyChooseUs: 'Specialist-level implant planning and placement, right here in Hosur — no need to travel for advanced procedures.',
    faqs: [
      {
        question: 'Does getting a dental implant hurt?',
        answer: 'The procedure is done under local anesthesia, so patients typically feel little to no pain during placement. Mild soreness for a few days afterward is normal and manageable with medication.'
      },
      {
        question: 'How long does the entire implant process take?',
        answer: 'It varies by case, but typically ranges from a few months to allow proper healing and bone integration before the final crown is placed. Dr. Ajila will give you a personalized timeline after your consultation.'
      },
      {
        question: 'How long do dental implants last?',
        answer: 'With good oral hygiene and regular check-ups, implants can last 15–20 years or even a lifetime.'
      },
      {
        question: 'Am I a candidate for dental implants?',
        answer: 'Most adults with adequate jawbone density are candidates. A consultation and diagnostic imaging will confirm suitability, and bone grafting can help if needed.'
      },
      {
        question: 'Are implants better than dentures or bridges?',
        answer: 'Implants are generally more durable and preserve jawbone health better than dentures or bridges, though the right option depends on your specific case — Dr. Ajila will discuss what\'s best for you.'
      }
    ],
    icon: 'Shield',
    image: '/images/implants after.jpg.jpeg',
    heroImage: '/images/IMPLANT 4.png',        // crown, abutment and post — the implant explained at a glance
    heroImagePosition: '50% 10%',              // keep the whole crown in the 4:3 frame
    bodyImage: '/images/IMPLANT 2.png',        // cross-section: implant seated in the jawbone (procedure details)
    whoItsForImage: '/images/IMPLANT 3.png',   // restored crown sitting naturally in the gum (the result)
    whyChooseImage: '/images/IMPLANT 1.png'    // implants and instruments on marble (specialist clinic)
  },
  {
    id: 's2',
    title: 'Cosmetic Dentistry',
    slug: 'cosmetic-dentistry',
    overview: 'Your smile is often the first thing people notice. Our cosmetic dentistry services are designed to enhance the appearance of your teeth while maintaining natural function and long-term oral health.',
    bodyCopy: 'Whether you\'re looking to brighten your smile before a special occasion or completely transform it with a smile makeover, our team creates personalized treatment plans based on your goals, facial structure, and natural teeth.',
    whatWeOffer: [
      'Teeth whitening (in-office)',
      'Porcelain and composite veneers',
      'Smile makeovers (combination treatments)',
      'Cosmetic bonding',
      'Smile design consultations'
    ],
    whoItsFor: 'Anyone looking to improve the color, shape, alignment, or overall appearance of their smile.',
    whyChooseUs: 'A specialist\'s eye for detail ensures cosmetic results that look natural and last — not just "off-the-shelf" fixes.',
    faqs: [
      {
        question: 'How long does teeth whitening last?',
        answer: 'Results typically last 6 months to 2 years, depending on your diet, habits (smoking, coffee/tea consumption), and oral hygiene routine.'
      },
      {
        question: 'Are veneers permanent?',
        answer: 'Veneers are a long-term solution (often lasting 10–15 years) but do require a small amount of tooth preparation, so they\'re considered a permanent commitment rather than reversible.'
      },
      {
        question: 'Will cosmetic treatment damage my natural teeth?',
        answer: 'No — treatments like whitening and bonding are non-invasive, and veneers involve only minimal, carefully controlled preparation to protect the health of your natural tooth structure.'
      },
      {
        question: 'How do I know which cosmetic treatment is right for me?',
        answer: 'During your consultation, Dr. Ajila will assess your teeth, discuss your goals, and recommend the most suitable option — whether that\'s a single treatment or a combination smile makeover.'
      },
      {
        question: 'Is cosmetic dentistry painful?',
        answer: 'Most cosmetic procedures are minimally invasive and cause little to no discomfort. Any necessary anesthesia will be discussed beforehand.'
      }
    ],
    icon: 'Smile',
    image: '/images/veneers after.jpg.jpeg',
    heroImage: '/images/warm-smile.png',                                 // a confident, natural smile — what cosmetic care aims for
    heroImagePosition: '58% 30%',                                        // keep the face centred in the arch
    bodyImage: '/images/discolored tooth management after.jpg.jpeg',     // brightened, evenly shaped front teeth (treatment detail)
    whoItsForImage: '/images/veneers after.jpg.jpeg',                    // a real patient's improved smile
    whyChooseImage: '/images/IMG-20260718-WA0019.jpg.jpeg'               // Dr. Ajila at work in the clinic — the specialist's eye
  },
  {
    id: 's3',
    title: 'Prosthodontics',
    slug: 'prosthodontics',
    overview: 'Prosthodontics is the specialized branch of dentistry focused on restoring and replacing damaged or missing teeth — Dr. Ajila\'s core area of expertise.',
    bodyCopy: 'From a single damaged tooth to complete full-mouth rehabilitation, prosthodontic treatment requires precision, planning, and an understanding of how teeth, gums, and jaw function work together. As a trained specialist, Dr. Ajila brings this expertise to every case, no matter how simple or complex.',
    whatWeOffer: [
      'Crowns and bridges',
      'Complete and partial dentures',
      'Full-mouth rehabilitation',
      'Smile restoration after trauma or extensive decay',
      'Bite (occlusion) correction'
    ],
    whoItsFor: 'Patients with extensively damaged, worn, or missing teeth who need functional and aesthetic restoration.',
    whyChooseUs: 'This is a specialist service — many general dental clinics refer out complex prosthodontic cases. At Fiji Dental Care, it\'s our area of focused expertise.',
    faqs: [
      {
        question: 'What\'s the difference between a crown and a bridge?',
        answer: 'A crown covers and protects a single damaged tooth, while a bridge replaces one or more missing teeth by anchoring to the adjacent teeth or implants.'
      },
      {
        question: 'Are dentures uncomfortable?',
        answer: 'Modern dentures, when properly fitted, are designed for comfort and a natural look. Dr. Ajila ensures a precise fit through careful measurement and adjustment, minimizing discomfort.'
      },
      {
        question: 'How long does full-mouth rehabilitation take?',
        answer: 'This depends on the complexity of your case — it can range from a few weeks to several months, done in planned stages. A personalized timeline is provided after your initial assessment.'
      },
      {
        question: 'Will my crown or bridge look natural?',
        answer: 'Yes — materials are selected and shade-matched to blend naturally with your existing teeth.'
      },
      {
        question: 'How do I care for my new crown, bridge, or denture?',
        answer: 'Regular brushing, flossing (or denture cleaning), and routine check-ups will help your restoration last as long as possible. Specific care instructions are provided after treatment.'
      }
    ],
    icon: 'Award',
    image: '/images/gallery/full-mouth-rehab-after.jpg',                // listing card: same patient, sharper copy
    heroImage: '/images/IMPLANT 3.png',                                  // porcelain crowns seated in the gum
    heroImagePosition: '50% 50%',
    bodyImage: '/images/fmr 2 after.jpg.jpeg',                           // full-arch crown restoration (procedure detail)
    whoItsForImage: '/images/gallery/full-mouth-rehab-after.jpg',       // a full-mouth rehabilitation patient's smile
    whoItsForImagePosition: '50% 58%',                                   // keep both eyes and smile in frame
    whyChooseImage: '/images/maxillofacial rehabilitation 1 after.jpg.jpeg' // complex reconstruction case — specialist work
  },
  {
    id: 's4',
    title: 'General Dentistry',
    slug: 'general-dentistry',
    overview: 'Good oral health starts with the basics. Our general dentistry services focus on prevention, early detection, and treatment of common dental issues — keeping your smile healthy for the long run.',
    bodyCopy: 'Regular dental visits help catch problems early, before they become painful or expensive to treat. Our general dentistry services are designed for patients of all ages, with a focus on comfort and clear communication at every step.',
    whatWeOffer: [
      'Routine check-ups and oral examinations',
      'Professional dental cleaning (scaling and polishing)',
      'Tooth-colored fillings',
      'Tooth extractions',
      'Gum disease treatment',
      'Oral hygiene guidance'
    ],
    whoItsFor: 'Everyone — general dentistry is the foundation of preventive oral health for the whole family.',
    whyChooseUs: 'Thorough examinations and honest recommendations, with no unnecessary treatments.',
    faqs: [
      {
        question: 'How often should I visit the dentist?',
        answer: 'We recommend a check-up and cleaning every 6 months, though your dentist may suggest more frequent visits depending on your oral health.'
      },
      {
        question: 'Are tooth-colored fillings as strong as metal fillings?',
        answer: 'Yes — modern composite fillings are durable and blend naturally with your teeth, making them a popular choice for both function and appearance.'
      },
      {
        question: 'Does a tooth extraction hurt?',
        answer: 'Extractions are performed under local anesthesia, so you shouldn\'t feel pain during the procedure. Some soreness afterward is normal and manageable with care instructions provided.'
      },
      {
        question: 'What are the signs of gum disease?',
        answer: 'Common signs include bleeding gums, persistent bad breath, gum recession, and tenderness. Early treatment can prevent more serious issues.'
      },
      {
        question: 'Do I need a filling if I don\'t feel any pain?',
        answer: 'Yes — cavities can be present without causing pain in early stages. Regular check-ups help catch and treat decay before it progresses.'
      }
    ],
    icon: 'Activity',
    image: '/images/IMG-20260718-WA0021.jpg.jpeg',                    // listing card matches the hero
    heroImage: '/images/IMG-20260718-WA0021.jpg.jpeg',                // the treatment chair — where check-ups happen
    heroImagePosition: '42% 50%',                                     // centre the chair in the arch
    bodyImage: '/images/gallery/discoloured-tooth-after.jpg',         // natural, tooth-coloured restorations
    whoItsForImage: '/images/gallery/missing-tooth-after.jpg',        // a smiling patient — care for everyone
    whoItsForImagePosition: '50% 58%',                                // keep eyes and smile in frame
    whyChooseImage: '/images/IMG-20260718-WA0019.jpg.jpeg'            // Dr. Ajila reviewing a case — thorough, honest advice
  },
  {
    id: 's5',
    title: 'Paediatric Dentistry',
    slug: 'paediatric-dentistry',
    overview: 'Children deserve a dental experience that\'s gentle, encouraging, and free of fear. Our paediatric dentistry services are designed to build positive dental habits from an early age.',
    bodyCopy: 'We understand that a child\'s first few dental visits shape how they feel about oral care for life. Our team takes a patient, friendly approach — explaining every step in simple terms and creating a calm environment for even the most anxious young patients.',
    whatWeOffer: [
      'First dental visits and routine check-ups for children',
      'Dental cleanings and fluoride treatments',
      'Cavity treatment in baby and permanent teeth',
      'Space maintainers',
      'Habit counseling (thumb-sucking, etc.)',
      'Preventive sealants'
    ],
    whoItsFor: 'Infants, children, and teens — from their very first tooth to their full permanent set.',
    whyChooseUs: 'A calm, child-friendly approach that helps kids feel safe and builds lifelong positive associations with dental care.',
    faqs: [
      {
        question: 'When should my child\'s first dental visit be?',
        answer: 'It\'s recommended to bring your child in by their first birthday, or within 6 months of their first tooth appearing, to establish good habits early.'
      },
      {
        question: 'Are baby teeth really worth treating if they\'ll fall out anyway?',
        answer: 'Yes — baby teeth guide the growth and spacing of permanent teeth, and untreated decay or early loss can cause long-term issues with alignment and speech development.'
      },
      {
        question: 'How can I help my child feel less anxious about dental visits?',
        answer: 'Our team uses a gentle, age-appropriate approach to explain each step, and we encourage parents to speak positively about visits beforehand. Bringing your child along for a sibling\'s or parent\'s routine check-up can also help.'
      },
      {
        question: 'What are dental sealants and does my child need them?',
        answer: 'Sealants are thin protective coatings applied to the chewing surfaces of back teeth to prevent cavities. They\'re commonly recommended for children as their permanent molars come in.'
      },
      {
        question: 'Is thumb-sucking something to worry about?',
        answer: 'Occasional thumb-sucking in younger children is normal, but prolonged habits can affect teeth alignment and jaw development. We can offer gentle guidance if it persists past preschool age.'
      }
    ],
    icon: 'Smile',
    image: '/images/IMG-20260718-WA0021.jpg.jpeg',
    heroImage: '/images/IMG-20260718-WA0021.jpg.jpeg',
    bodyImage: '/images/tongue tie treatment using laser after.jpg.jpeg',
    whoItsForImage: '/images/tongue tie treatment using laser before.jpg.jpeg',
    whyChooseImage: '/images/IMG-20260718-WA0012.jpg.jpeg'
  },
  {
    id: 's6',
    title: 'Root Canal Treatment',
    slug: 'root-canal',
    overview: 'When decay or infection reaches the inner pulp of a tooth, root canal treatment can relieve pain and save the natural tooth — avoiding the need for extraction.',
    bodyCopy: 'Root canal treatment has a reputation for being painful, but with modern techniques and careful anesthesia, the procedure is designed to relieve pain, not cause it. Our goal is always to preserve your natural tooth wherever possible, restoring it with a crown for long-term strength and function.',
    whatWeOffer: [
      'Root canal treatment (single and multi-visit)',
      'Retreatment of previously treated teeth',
      'Post-treatment crown restoration',
      'Pain management and emergency root canal care'
    ],
    whoItsFor: 'Patients experiencing tooth pain, sensitivity to hot/cold, or swelling due to infection or deep decay.',
    whyChooseUs: 'A gentle, precise approach focused on pain relief and saving your natural tooth wherever possible.',
    faqs: [
      {
        question: 'Is root canal treatment painful?',
        answer: 'With modern anesthesia techniques, most patients feel little to no pain during the procedure — often less than the pain caused by the infection itself. Some mild soreness afterward is normal.'
      },
      {
        question: 'How many visits does root canal treatment take?',
        answer: 'This depends on the tooth and severity of infection — some cases are completed in a single visit, while others require two or more sessions.'
      },
      {
        question: 'Do I need a crown after a root canal?',
        answer: 'In most cases, yes. A crown protects the treated tooth, which can become more brittle over time, and restores full chewing function.'
      },
      {
        question: 'What happens if I don\'t get a root canal for an infected tooth?',
        answer: 'Leaving an infection untreated can lead to worsening pain, abscess formation, and eventually tooth loss. Root canal treatment is often the best way to save the natural tooth.'
      },
      {
        question: 'Will the tooth still work normally after treatment?',
        answer: 'Yes — once restored with a crown, a root canal-treated tooth functions like any other natural tooth for biting and chewing.'
      }
    ],
    icon: 'Zap',
    image: '/images/gallery/discoloured-tooth-after.jpg',              // listing card matches the hero
    heroImage: '/images/gallery/discoloured-tooth-after.jpg',          // a darkened (non-vital) tooth, saved and restored
    heroImagePosition: '50% 50%',
    bodyImage: '/images/broken tooth management after.jpg.jpeg',       // natural front teeth preserved and restored
    whoItsForImage: '/images/fractured tooth before.jpg.jpeg',         // the damaged tooth patients arrive with
    whyChooseImage: '/images/dr-ajila-theresita.png',                  // Dr. Ajila — gentle, precise care
    whyChooseImagePosition: '50% 30%'
  }
];

export const doctor: Doctor = {
  id: 'doc1',
  name: 'Dr. Ajila Theresita',
  slug: 'dr-ajila-theresita',
  role: 'Founder & Chief Specialist',
  credentials: 'MDS (Prosthodontics and Implantology)',
  image: '/images/doctor profile.png',
  bio: 'Dr. Ajila Theresita, MDS, is a highly trained Prosthodontist and Implantologist dedicated to restoring smiles with precision and artistry. Specializing in dental implants, full-mouth rehabilitation, crowns, bridges, and smile makeovers, Dr. Ajila combines clinical excellence with a gentle, patient-centered approach. With a strong foundation in advanced prosthodontic techniques, she is passionate about helping patients regain not just their bite, but their confidence.',
  specialties: [
    'Dental Implants',
    'Full-Mouth Rehabilitation',
    'Crowns & Bridges',
    'Smile Makeovers & Aesthetics'
  ],
  schedule: 'Mon - Sat: 9:00 AM - 8:00 PM',
  education: [
    'Bachelor of Dental Surgery (BDS) - Prestigious Dental Institute, India',
    'Master of Dental Surgery (MDS) in Prosthodontics and Implantology'
  ],
  experience: '7+ Years of Clinical Excellence',
  phone: '+91 98765 43210',
  email: 'drajila@fijidentalcare.com'
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajasekar M.',
    role: 'Business Owner, Hosur',
    rating: 5,
    text: 'Dr. Ajila explained everything clearly and my implant procedure was completely painless. I used to travel to Bangalore for my dental needs, but now I get world-class treatment right here in Hosur. Highly recommend!',
    date: 'June 12, 2026',
    image: ''
  },
  {
    id: 't2',
    name: 'Lavanya S.',
    role: 'IT Professional, Hosur',
    rating: 5,
    text: 'Best dental clinic in Hosur. Clean, professional, and very caring staff. The clinic feels like a premium lounge rather than a scary hospital. My daughters cosmetic smile design turned out amazing.',
    date: 'May 20, 2026',
    image: ''
  },
  {
    id: 't3',
    name: 'Nagaraj K.',
    role: 'Retired Professor, Elathagiri',
    rating: 5,
    text: 'I got full dentures made by Dr. Ajila. The fit is perfect and I can eat without pain. Her MDS expertise in Prosthodontics is clearly visible in the precision of her work.',
    date: 'July 04, 2026',
    image: ''
  }
];

export const galleryCases: GalleryCase[] = [
  {
    id: 'g1',
    title: 'Full-Arch Implant Restoration',
    description: 'A completely toothless patient given a full set of fixed, implant-supported teeth — restoring chewing, speech, lip support and a confident smile.',
    beforeImage: '/images/gallery/implants-before.jpg',
    afterImage: '/images/gallery/implants-after.jpg',
    category: 'Dental Implants',
    aspectRatio: 4 / 5,
    highlights: [
      { icon: 'implant', text: 'Fixed implant-supported teeth' },
      { icon: 'chew', text: 'Confident chewing & clear speech' },
      { icon: 'face', text: 'Restored lip & facial support' },
    ]
  },
  {
    id: 'g2',
    title: 'Veneers for Gaps & Uneven Teeth',
    description: 'Spaced, small and uneven front teeth reshaped with veneers to close the gaps and create a uniform, natural-looking smile.',
    beforeImage: '/images/gallery/veneers-before.jpg',
    afterImage: '/images/gallery/veneers-after.jpg',
    category: 'Cosmetic Dentistry',
    aspectRatio: 4 / 5,
    highlights: [
      { icon: 'sparkle', text: 'Gaps closed with veneers' },
      { icon: 'measure', text: 'Even tooth size & proportion' },
      { icon: 'smile', text: 'Natural, uniform smile line' },
    ]
  },
  {
    id: 'g3',
    title: 'Full Mouth Rehabilitation',
    description: 'Worn, broken and missing teeth rebuilt across both arches, restoring a comfortable bite and a bright, even smile.',
    beforeImage: '/images/gallery/full-mouth-rehab-before.jpg',
    afterImage: '/images/gallery/full-mouth-rehab-after.jpg',
    category: 'Prosthodontics',
    aspectRatio: 4 / 5,
    highlights: [
      { icon: 'crown', text: 'Both arches rebuilt' },
      { icon: 'chew', text: 'Comfortable, balanced bite' },
      { icon: 'shade', text: 'Bright, even tooth shade' },
    ]
  },
  {
    id: 'g4',
    title: 'Discoloured Front Tooth Correction',
    description: 'A dark, grey-stained upper front tooth and its neighbour restored with natural-shade ceramic crowns that blend with the surrounding teeth.',
    beforeImage: '/images/gallery/discoloured-tooth-before.jpg',
    afterImage: '/images/gallery/discoloured-tooth-after.jpg',
    category: 'Cosmetic Dentistry',
    aspectRatio: 3 / 2,
    highlights: [
      { icon: 'crown', text: 'Ceramic crowns on front teeth' },
      { icon: 'shade', text: 'Shade-matched to natural teeth' },
      { icon: 'measure', text: 'Gap and shape corrected' },
    ]
  },
  {
    id: 'g5',
    title: 'Missing Front Tooth Replacement',
    description: 'A missing upper front tooth replaced with a fixed, tooth-coloured restoration matched in shape and shade to the natural smile.',
    beforeImage: '/images/gallery/missing-tooth-before.jpg',
    afterImage: '/images/gallery/missing-tooth-after.jpg',
    category: 'Prosthodontics',
    aspectRatio: 4 / 5,
    highlights: [
      { icon: 'tooth', text: 'Fixed replacement tooth' },
      { icon: 'shade', text: 'Matched shape & shade' },
      { icon: 'smile', text: 'Complete, confident smile' },
    ]
  },
  {
    id: 'g6',
    title: 'Complete Denture Smile',
    description: 'Custom complete dentures for a patient with very few remaining teeth, giving back a full smile, facial support and everyday chewing.',
    beforeImage: '/images/gallery/complete-denture-before.jpg',
    afterImage: '/images/gallery/complete-denture-after.jpg',
    category: 'Prosthodontics',
    aspectRatio: 4 / 5,
    highlights: [
      { icon: 'crown', text: 'Custom complete dentures' },
      { icon: 'chew', text: 'Everyday chewing restored' },
      { icon: 'face', text: 'Natural facial support' },
    ]
  }
];

// Prisma Client Singleton for database operations
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
