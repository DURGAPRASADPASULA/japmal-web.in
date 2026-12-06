import imgAsset1 from '../assets/images/hero_sacred_malas_1794543667283.jpg';
import imgAsset2 from '../assets/images/karungali_original_mala_1794543668217.jpg';
import imgAsset3 from '../assets/images/karungali_copper_mala_1794543668232.jpg';
import imgAsset4 from '../assets/images/karungali_silver_mala_1794543668335.jpg';
import imgAsset5 from '../assets/images/karungali_bracelet_beads_1794543668428.jpg';
import imgAsset6 from '../assets/images/red_sandalwood_mala_1794543670034.jpg';
import imgAsset7 from '../assets/images/white_sandalwood_mala_1794543669015.jpg';
import imgAsset8 from '../assets/images/tulsi_japa_mala_1794543670789.jpg';
import imgAsset9 from '../assets/images/gomukhi_bag_counter_1794543673322.jpg';
import imgAsset10 from '../assets/images/sphatik_crystal_mala_1794543670847.jpg';
import imgAsset11 from '../assets/images/kamal_gatta_mala_1794543673087.jpg';
import imgAsset12 from '../assets/images/brass_pooja_thali_1794543674727.jpg';
import imgAsset13 from '../assets/images/haldi_turmeric_mala_1794543672509.jpg';
import imgAsset14 from '../assets/images/nepali_rudraksha_mala_1794543672668.jpg';
import imgAsset15 from '../assets/images/karungali_rudraksha_combo_1794543675179.jpg';

import { CategoryName, Product } from '../types/store';

export const HERO_BANNER_IMAGE = imgAsset1;

export const PRAN_PRATISHTHA_FEE = 251;
export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 99;

export const CAPPING_UPCHARGE: Record<'Plain' | 'Silver' | 'Copper', number> = {
  Plain: 0,
  Copper: 550,
  Silver: 1650,
};

export const BEAD_SIZE_UPCHARGE: Record<'6mm' | '8mm' | '10mm', number> = {
  '6mm': 0,
  '8mm': 200,
  '10mm': 450,
};

export const PRODUCTS: Product[] = [
  {
    id: 'karungali-original-108',
    sku: 'VM-KRG-108',
    name: 'Original 108-Bead Karungali Mala',
    subtitle: 'Unpolished Heartwood Ebony · Lab Certified',
    category: 'Karungali Malas',
    basePrice: 1290,
    compareAtPrice: 1650,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Tamil Nadu Heartwood',
    images: [
      imgAsset2,
      imgAsset3,
      imgAsset4,
    ],
    tag: 'Bestseller',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Hand-turned from mature black heartwood of the sacred Karungali tree (Diospyros ebenum), knotted cleanly on braided silk thread for daily japa and grounding.',
    spiritualBenefits: [
      'Traditionally revered in Siddha and Vedic traditions for anchoring scattered thoughts during mantra japa and dhyana.',
      'Associated with Mangala (Mars) harmony, cultivating steadiness, courage, and protection from stagnant energy.',
      'Naturally dense heartwood warms gently against the skin without artificial black dyes, waxes, or chemical lacquer.',
    ],
    authenticityGuide: {
      waterTestTitle: 'How to Verify Authentic Karungali Wood in Water',
      waterTestSteps: [
        'Pour clean room-temperature water into a transparent glass tumbler.',
        'Gently place 2–3 beads or a section of your Karungali mala into the water.',
        'Genuine high-density heartwood Karungali sinks naturally to the bottom within seconds—unlike dyed softwood imitations that float.',
        'Keep soaked for 30 minutes and check the water: authentic Karungali leaves clear water without bleeding artificial black ink or dye (a faint natural amber-tea tint after prolonged soaking is normal for raw botanical heartwood).',
      ],
      careInstructions: [
        'Wipe dry immediately with a soft cotton cloth after performing the water test.',
        'Remove before showering with chemical soaps or swimming in chlorinated pools.',
        'Once every two months, lightly condition the beads with a drop of pure sesame or sandalwood oil to preserve natural luster.',
      ],
    },
    reviews: [
      {
        id: 'rev-1',
        author: 'Raghavan Subramanian',
        city: 'Chennai',
        rating: 5,
        date: '14 Oct 2026',
        variantBought: '8mm · Plain · Pran Pratishtha',
        comment:
          'Tested a bead in water right out of the box—it sank immediately and left zero dye. The weight and natural grain feel deeply calming during morning Gayatri japa.',
      },
      {
        id: 'rev-2',
        author: 'Ananya Deshmukh',
        city: 'Pune',
        rating: 5,
        date: '02 Nov 2026',
        variantBought: '6mm · Plain',
        comment:
          'The 6mm size sits comfortably around the neck all day and glides smoothly between the fingers. Arrived with the botanical lab certificate inside.',
      },
    ],
  },
  {
    id: 'karungali-silver-capped',
    sku: 'VM-KRG-SLV',
    name: '925 Silver-Capped Karungali Mala',
    subtitle: 'Hand-Filigreed Sterling Silver Caps · 108+1',
    category: 'Karungali Malas',
    basePrice: 1840,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Coimbatore Artisanal Guild',
    images: [
      imgAsset4,
      imgAsset2,
      imgAsset3,
    ],
    tag: 'Heirloom Craft',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Silver',
    supportsPranPratishtha: true,
    shortDescription:
      'Authentic black Karungali ebony beads framed with intricate 925 sterling silver lotus caps, balancing fiery earth grounding with lunar cooling serenity.',
    spiritualBenefits: [
      'Pure silver pairs Soma (lunar) calmness with Karungali heartwood strength for balanced emotional clarity.',
      'Individually knotted between capped beads for lifetime durability during rigorous daily mantra counting.',
      'Suited for both sacred altar japa and dignified daily wear.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Authentic Ebony & Hallmarked Silver Verification',
      waterTestSteps: [
        'Each silver cap is crafted from 925 sterling silver and paired with lab-verified high-density Diospyros ebenum beads.',
        'Natural Karungali heartwood carries a specific gravity above 1.05, sinking in water without releasing synthetic pigment.',
      ],
      careInstructions: [
        'Store in the provided cotton pouch away from damp humidity to keep the sterling silver bright.',
        'Polish silver caps gently with a dry microfibre cloth; avoid liquid silver dips on wooden beads.',
      ],
    },
    reviews: [
      {
        id: 'rev-3',
        author: 'Vikramaditya Nair',
        city: 'Kochi',
        rating: 5,
        date: '28 Oct 2026',
        variantBought: '8mm · Silver Caps · Pran Pratishtha',
        comment:
          'Exquisite filigree on every single silver cap. You can tell each knot was tied by hand with care.',
      },
    ],
  },
  {
    id: 'karungali-copper-capped',
    sku: 'VM-KRG-CPR',
    name: 'Copper-Capped Karungali Mala',
    subtitle: 'Hand-Beaten Pure Copper Caps · 108+1',
    category: 'Karungali Malas',
    basePrice: 1440,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Madurai Craft Collective',
    images: [
      imgAsset3,
      imgAsset2,
      imgAsset4,
    ],
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Copper',
    supportsPranPratishtha: true,
    shortDescription:
      'Pure unlacquered Tamba (copper) caps embrace each dark Karungali bead, traditionally prized in yogic sadhana for heightened pranic conductivity.',
    spiritualBenefits: [
      'Copper (Tamba) has been used in Vedic rituals for millennia as a pure conductor of vital energy during pranayama and japa.',
      'Supports steadfast concentration, vitality, and grounding during early morning Brahma Muhurta practices.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Copper & Heartwood Purity Check',
      waterTestSteps: [
        'Unlacquered pure copper naturally develops a rich temple patina over months of skin contact.',
        'Raw ebony beads underneath remain dense, unstained, and water-sink verified.',
      ],
      careInstructions: [
        'Refresh dull copper caps gently using a dry soft cloth or minimal dry ash polish without wetting the wood.',
        'Keep away from perfumes and chemical deodorants.',
      ],
    },
    reviews: [
      {
        id: 'rev-4',
        author: 'Siddharth Kulkarni',
        city: 'Bengaluru',
        rating: 5,
        date: '19 Oct 2026',
        variantBought: '10mm · Copper Caps',
        comment:
          'The warm copper glow against the deep black ebony looks timeless. Heavy, grounded feel in hand.',
      },
    ],
  },
  {
    id: 'karungali-bracelet-stretch',
    sku: 'VM-KRG-BRC',
    name: 'Karungali Ebony Wrist Bracelet',
    subtitle: 'Natural Unpolished Ebony · 6mm, 8mm, 10mm',
    category: 'Karungali Malas',
    basePrice: 590,
    beadCount: '21–27 Wrist Beads',
    origin: 'Tamil Nadu Heartwood',
    images: [
      imgAsset5,
      imgAsset2,
    ],
    tag: 'Daily Wear',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Strung on durable double-core elastic cord for effortless everyday wear. Available in refined 6mm, classic 8mm, and bold 10mm natural Karungali beads.',
    spiritualBenefits: [
      'Ideal for continuous daily wear at work or travel when a full 108-bead mala stays on your home altar.',
      'Helps maintain calm focus and grounded presence throughout demanding days.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Water-Sink Verification for Wrist Beads',
      waterTestSteps: [
        'An included spare test bead allows you to perform the water-sink test before wearing.',
        'Real Karungali sinks cleanly with zero dye bleeding.',
      ],
      careInstructions: [
        'Slide off gently before washing hands with harsh detergents to protect the inner elastic cord.',
        'Condition once a season with pure sesame oil.',
      ],
    },
    reviews: [
      {
        id: 'rev-5',
        author: 'Meera Krishnan',
        city: 'Hyderabad',
        rating: 5,
        date: '05 Nov 2026',
        variantBought: '8mm · Plain',
        comment:
          'Appreciated the spare bead included for testing! Ordered 6mm for myself and 10mm for my father.',
      },
    ],
  },
  {
    id: 'red-sandalwood-japmala',
    sku: 'VM-JMP-RKT',
    name: 'Red Sandalwood (Rakta Chandan) Japmala',
    subtitle: 'Aromatic Deep Crimson Heartwood · 108+1',
    category: 'Japmalas',
    basePrice: 1350,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Andhra Pradesh Forests',
    images: [
      imgAsset6,
      imgAsset7,
    ],
    tag: 'Devi & Surya Japa',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Turned from authentic Pterocarpus santalinus heartwood, prized for Devi, Durga, and Surya mantra sadhana with naturally rich crimson grain.',
    spiritualBenefits: [
      'Traditionally used in Shakta and Devi upasana to invoke courage, vitality, and devoted focus.',
      'Gentle grounding warmth calms restless thoughts during long evening chanting sessions.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Genuine Rakta Chandan Identification',
      waterTestSteps: [
        'True Red Sandalwood has fine dark pores and a rich matte crimson-mahogany tone rather than glossy paint.',
        'High-density heartwood feels noticeably solid in the palm.',
      ],
      careInstructions: [
        'Keep away from water and moisture to preserve the natural wood grain and tassel.',
        'Store in a dry Gomukhi bag or linen pouch after japa.',
      ],
    },
    reviews: [
      {
        id: 'rev-6',
        author: 'Kavita Iyer',
        city: 'Mumbai',
        rating: 5,
        date: '21 Oct 2026',
        variantBought: '8mm · Plain · Pran Pratishtha',
        comment:
          'Deep natural color with zero artificial varnish. Perfect for Navaratri and daily Lalita Sahasranama.',
      },
    ],
  },
  {
    id: 'white-sandalwood-japmala',
    sku: 'VM-JMP-WHT',
    name: 'Mysore White Sandalwood Japmala',
    subtitle: 'Fragrant Santalum Album · 108+1 Beads',
    category: 'Japmalas',
    basePrice: 2490,
    compareAtPrice: 2890,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Mysore Heritage Craft',
    images: [
      imgAsset7,
      imgAsset6,
    ],
    tag: 'Natural Fragrance',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Silky pale golden Mysore Chandan prayer beads emitting a subtle, naturally soothing sandalwood aroma that deepens as the beads warm in your hand.',
    spiritualBenefits: [
      'Renowned across Vedic and Buddhist traditions for cooling pitta, quieting anxiety, and deepening contemplative stillness.',
      'Subtle natural scent anchors breath awareness during meditation.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Pure Mysore Chandan Verification',
      waterTestSteps: [
        'Authentic White Sandalwood smells creamy, woody, and soft—never sharp or synthetic perfume-like.',
        'Warming a bead gently between your fingers releases its subtle natural essential oil aroma.',
      ],
      careInstructions: [
        'Store inside the sealed cedar-lined pouch to retain natural fragrance over years.',
        'Avoid soaking in water or spraying external perfumes.',
      ],
    },
    reviews: [
      {
        id: 'rev-7',
        author: 'Dr. Arvind Joshi',
        city: 'Jaipur',
        rating: 5,
        date: '10 Nov 2026',
        variantBought: '8mm · Pran Pratishtha',
        comment:
          'The natural Mysuru chandan aroma is gentle and authentic, not perfumed. Superb bead symmetry.',
      },
    ],
  },
  {
    id: 'vrindavan-tulsi-mala',
    sku: 'VM-JMP-TLS',
    name: 'Vrindavan Sacred Tulsi Mala',
    subtitle: 'Hand-Knotted Holy Basil Wood · 108+1',
    category: 'Japmalas',
    basePrice: 540,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Vrindavan Artisans',
    images: [
      imgAsset8,
      imgAsset9,
    ],
    tag: 'Vaishnava Tradition',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Ethically harvested dried stems of sacred Vrindavan Rama Tulsi, hand-lathed and tightly knotted on pure cotton thread for Bhakti and Naam japa.',
    spiritualBenefits: [
      'Held dearest in Vaishnava devotion for Vishnu, Rama, and Krishna mantra meditation.',
      'Lightweight organic wood warms quickly in the palm, making multi-round daily japa effortless.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Natural Tulsi Craftsmanship',
      waterTestSteps: [
        'Made from naturally dried sacred Tulsi stem wood without bleaching agents.',
        'Each bead displays subtle organic grain variations unique to botanical stems.',
      ],
      careInstructions: [
        'Always use inside a clean Gomukhi Japa bag during mantra chanting.',
        'Keep dry and store respectfully on your home altar.',
      ],
    },
    reviews: [
      {
        id: 'rev-8',
        author: 'Radhika Sharma',
        city: 'Mathura',
        rating: 5,
        date: '29 Oct 2026',
        variantBought: '8mm · Plain',
        comment:
          'Very smooth knots between beads so my fingers never catch during 16 rounds of daily japa.',
      },
    ],
  },
  {
    id: 'sphatik-crystal-mala',
    sku: 'VM-JMP-SPH',
    name: 'Natural Quartz Sphatik Mala',
    subtitle: 'Diamond-Cut Pure Clear Crystal · 108+1',
    category: 'Japmalas',
    basePrice: 1990,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Himalayan Quartz Lapidary',
    images: [
      imgAsset10,
      imgAsset4,
    ],
    tag: 'Cooling Clarity',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Hand-faceted natural rock crystal (Sphatik) beads that remain perceptibly cool to the touch, ideal for Saraswati, Shiva, and contemplative meditation.',
    spiritualBenefits: [
      'Amplifies mental clarity and cools excessive bodily heat and restlessness.',
      'Revered for Devi Saraswati, Chandra, and Sukra sadhana.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Genuine Sphatik vs. Glass Test',
      waterTestSteps: [
        'Natural Sphatik feels noticeably cooler than ambient glass and retains coolness against the neck.',
        'Subtle internal mineral veils or tiny natural inclusions confirm genuine earth-mined quartz rather than synthetic glass.',
      ],
      careInstructions: [
        'Cleanse occasionally under cool running water and dry thoroughly with a soft linen cloth.',
        'Store separately in a padded pouch to prevent facets from scratching softer stones.',
      ],
    },
    reviews: [
      {
        id: 'rev-9',
        author: 'Nandini Rao',
        city: 'Mysuru',
        rating: 5,
        date: '08 Nov 2026',
        variantBought: '8mm · Plain',
        comment:
          'Cool to the touch immediately and catches morning sunlight beautifully. Definitely real natural quartz.',
      },
    ],
  },
  {
    id: 'kamal-gatta-mala',
    sku: 'VM-JMP-KML',
    name: 'Lotus Seed (Kamal Gatta) Japmala',
    subtitle: 'Sacred Dried Lotus Seeds · 108+1 Beads',
    category: 'Japmalas',
    basePrice: 740,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Bengal & Varanasi Wetlands',
    images: [
      imgAsset11,
      imgAsset12,
    ],
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Authentic sun-dried Nelumbo nucifera lotus seeds strung for Mahalakshmi japa, Diwali rituals, and abundance-centered gratitude meditation.',
    spiritualBenefits: [
      'Symbolizes unblemished spiritual growth rising serene above muddy waters.',
      'Traditional choice for Sri Suktam and Mahalakshmi mantra sadhana on Fridays and full moons.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Natural Seed Selection',
      waterTestSteps: [
        'Each seed is hand-sorted for uniform oval density and natural dark earthy ridges.',
        'Zero artificial brown dye or plastic coating.',
      ],
      careInstructions: [
        'Store in an airtight dry box or cotton bag away from moisture.',
        'Do not wash with water; dust gently with a dry brush.',
      ],
    },
    reviews: [
      {
        id: 'rev-10',
        author: 'Priya Menon',
        city: 'Thiruvananthapuram',
        rating: 5,
        date: '25 Oct 2026',
        variantBought: '8mm · Pran Pratishtha',
        comment:
          'Ordered ahead of Diwali Lakshmi Pooja—very uniform seeds and strong orange silk tassel.',
      },
    ],
  },
  {
    id: 'haldi-turmeric-mala',
    sku: 'VM-JMP-HLD',
    name: 'Haldi (Turmeric Root) Japmala',
    subtitle: 'Auspicious Dried Haridra Beads · 108+1',
    category: 'Japmalas',
    basePrice: 640,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Erode & Sangli Farms',
    images: [
      imgAsset13,
      imgAsset11,
    ],
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Crafted from whole cured golden turmeric rhizomes (Haridra), revered in Brihaspati (Jupiter) and Bagalamukhi traditions for wisdom and auspicious clarity.',
    spiritualBenefits: [
      'Traditionally used for Guru (Jupiter) mantra japa and Thursday devotional practices.',
      'Warm golden hue inspires optimism, steadiness, and protective clarity.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Pure Whole-Rhizome Craft',
      waterTestSteps: [
        'Carved from sun-cured whole turmeric roots—not compressed flour paste.',
        'Exhibits subtle natural earthy aroma and organic root texture.',
      ],
      careInstructions: [
        'Keep completely dry; moisture softens natural turmeric root.',
        'Keep in a dedicated cloth pouch when not in meditation.',
      ],
    },
    reviews: [
      {
        id: 'rev-11',
        author: 'Suresh Tiwari',
        city: 'Varanasi',
        rating: 5,
        date: '16 Oct 2026',
        variantBought: '8mm · Plain',
        comment:
          'Genuine carved turmeric root beads—none of the powdery resin fakes found elsewhere.',
      },
    ],
  },
  {
    id: 'nepali-rudraksha-mala',
    sku: 'VM-RDR-5MK',
    name: '5-Mukhi Nepali Rudraksha Mala',
    subtitle: 'X-Ray Verified 5-Faced Seeds · 108+1',
    category: 'Rudraksha',
    basePrice: 2290,
    compareAtPrice: 2750,
    beadCount: '108 + 1 Guru Bead',
    origin: 'Eastern Nepal Hills',
    images: [
      imgAsset14,
      imgAsset15,
    ],
    tag: 'Lab Certified',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'High-altitude 5-Mukhi Panchmukhi Rudraksha beads sourced from Nepal, featuring deep natural grooves and antique brass spacers for Shiva dhyana.',
    spiritualBenefits: [
      'Represents Kalagni Rudra, bringing tranquil composure, steady breath, and freedom from mental fatigue.',
      'Safe and auspicious for seekers of all ages for daily Om Namah Shivaya japa and wear.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Nepali Rudraksha Verification',
      waterTestSteps: [
        'Each batch undergoes X-ray compartment verification to confirm five authentic internal seed locules.',
        'Natural grooves run seamlessly from pole to pole without carved joints.',
      ],
      careInstructions: [
        'Remove before bathing with soaps; brush grooves gently with a dry soft toothbrush every few months.',
        'Condition lightly with almond or sesame oil to nourish natural seeds.',
      ],
    },
    reviews: [
      {
        id: 'rev-12',
        author: 'Mahadev Iyer',
        city: 'Coimbatore',
        rating: 5,
        date: '04 Nov 2026',
        variantBought: '8mm · Plain · Pran Pratishtha',
        comment:
          'Heavy, crisp mukhis and deep authentic Nepali texture. The brass spacers add great balance.',
      },
    ],
  },
  {
    id: 'gomukhi-japa-bag',
    sku: 'VM-ACC-GMK',
    name: 'Handloom Cotton Gomukhi Japa Bag',
    subtitle: 'Embroidered Sacred Cow-Mouth Pouch',
    category: 'Pooja Essentials',
    basePrice: 420,
    beadCount: 'Fits 108-Bead Malas (6–10mm)',
    origin: 'Varanasi Handloom Weavers',
    images: [
      imgAsset9,
      imgAsset8,
    ],
    supportsBeadSizes: false,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: false,
    shortDescription:
      'Traditional cow-shaped (Gomukhi) woven saffron cotton bag with antique gold embroidery and dedicated index-finger opening to keep your mala pure during japa.',
    spiritualBenefits: [
      'Protects your energized japmala from dust, accidental floor contact, and distraction during mantra practice.',
      'Generous inner gusset accommodates 6mm, 8mm, and 10mm 108-bead malas comfortably.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Handloom Fabric Quality',
      waterTestSteps: [
        'Woven from breathable 100% unbleached organic cotton dyed in warm temple saffron.',
        'Reinforced stitched seam prevents stray threads from snagging beads.',
      ],
      careInstructions: [
        'Gentle cold hand wash separately and dry in shade.',
      ],
    },
    reviews: [
      {
        id: 'rev-13',
        author: 'Smt. Vasudha Kulkarni',
        city: 'Nagpur',
        rating: 5,
        date: '11 Oct 2026',
        variantBought: 'Standard Handloom',
        comment:
          'Soft cotton inside and roomy enough for my 10mm Karungali mala without tangling.',
      },
    ],
  },
  {
    id: 'brass-mala-counter-ring',
    sku: 'VM-ACC-CNT',
    name: 'Antique Brass Mala Counter Ring',
    subtitle: 'Mechanical 5-Digit Tactile Japa Tally',
    category: 'Pooja Essentials',
    basePrice: 350,
    beadCount: 'Counts 00000 – 99999 Rounds',
    origin: 'Moradabad Metalcraft',
    images: [
      imgAsset9,
      imgAsset12,
    ],
    supportsBeadSizes: false,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: false,
    shortDescription:
      'Battery-free mechanical brass tally ring worn comfortably on the thumb or forefinger to track completed 108-bead mala rounds effortlessly.',
    spiritualBenefits: [
      'Allows uninterrupted mantra absorption across 16, 54, or 108 daily rounds without losing tally.',
      'Zero screens or digital distraction during sacred sadhana.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Solid Cast Brass Mechanism',
      waterTestSteps: [
        'Precision mechanical gears require no batteries and offer a quiet, reassuring tactile click.',
      ],
      careInstructions: [
        'Keep dry and wipe with a soft cotton cloth after use.',
      ],
    },
    reviews: [
      {
        id: 'rev-14',
        author: 'Prakash Verma',
        city: 'Lucknow',
        rating: 5,
        date: '22 Oct 2026',
        variantBought: 'Antique Brass',
        comment:
          'Solid mechanical action and no plastic feel. Tracks my daily 11-mala Sankalpa reliably.',
      },
    ],
  },
  {
    id: 'hammered-brass-pooja-thali',
    sku: 'VM-ACC-THL',
    name: 'Hammered Pure Brass Pooja Thali Set',
    subtitle: '5-Piece Temple Altar Ensemble',
    category: 'Pooja Essentials',
    basePrice: 2850,
    compareAtPrice: 3300,
    beadCount: '10-inch Thali + 4 Vessels',
    origin: 'Moradabad Heritage Foundry',
    images: [
      imgAsset12,
      imgAsset9,
    ],
    tag: '5-Piece Set',
    supportsBeadSizes: false,
    defaultBeadSize: '8mm',
    supportsCapping: false,
    defaultCapping: 'Plain',
    supportsPranPratishtha: false,
    shortDescription:
      'Hand-hammered heavy-gauge pure brass Pooja thali accompanied by an Akhand-style diya lamp, temple ghanti bell, kumkum katori, and agarbatti stand.',
    spiritualBenefits: [
      'Brings serene architectural warmth and authentic Vedic temple presence to your home mandir.',
      'Heavy-gauge Pital brass resists heat warping and endures for generations.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Pure Pital Brass Craft',
      waterTestSteps: [
        'Crafted from virgin heavy-gauge solid brass without hollow steel cores.',
        'Hand-embossed lotus border crafted by third-generation artisans.',
      ],
      careInstructions: [
        'Clean gently with tamarind paste or pitambari powder and dry immediately with a cotton towel.',
      ],
    },
    reviews: [
      {
        id: 'rev-15',
        author: 'Lakshmi Narayanan',
        city: 'Madurai',
        rating: 5,
        date: '07 Nov 2026',
        variantBought: '5-Piece Brass Set',
        comment:
          'Substantial weight and a clear, resonant bell tone. Elevates our daily morning aarti.',
      },
    ],
  },
  {
    id: 'karungali-rudraksha-combo',
    sku: 'VM-CMB-KRD',
    name: 'Karungali & Rudraksha Sacred Combo',
    subtitle: 'Two 108-Bead Malas · Sandalwood Gift Box',
    category: 'Combo Sets',
    basePrice: 3190,
    compareAtPrice: 3890,
    beadCount: '2 × 108-Bead Malas + Certificate',
    origin: 'Tamil Nadu & Nepal',
    images: [
      imgAsset15,
      imgAsset2,
      imgAsset14,
    ],
    tag: 'Save ₹700',
    supportsBeadSizes: true,
    defaultBeadSize: '8mm',
    supportsCapping: true,
    defaultCapping: 'Plain',
    supportsPranPratishtha: true,
    shortDescription:
      'Our signature sacred pairing: an Original 108-Bead Karungali Ebony Mala and an X-Ray Verified 5-Mukhi Nepali Rudraksha Mala housed in a keepsake wooden box.',
    spiritualBenefits: [
      'Combines earthy Karungali grounding with serene Rudraksha composure for complete morning and evening sadhana.',
      'Includes dual lab authenticity certificates and a complimentary organic cotton storage pouch.',
    ],
    authenticityGuide: {
      waterTestTitle: 'Dual Lab Certification Included',
      waterTestSteps: [
        'Includes signed certificate of botanical origin for Karungali ebony and X-ray verification for 5-Mukhi Rudraksha.',
        'Both malas pass traditional density and water-sink inspection.',
      ],
      careInstructions: [
        'Store each mala in its separate felt compartment inside the keepsake box.',
        'Condition both woods lightly with sesame oil twice a year.',
      ],
    },
    reviews: [
      {
        id: 'rev-16',
        author: 'Sandeep Chatterjee',
        city: 'Kolkata',
        rating: 5,
        date: '01 Nov 2026',
        variantBought: '8mm · Plain · Pran Pratishtha',
        comment:
          'Gifted this box to my parents for their anniversary. Presentation, lab card, and bead quality are impeccable.',
      },
    ],
  },
];

export const CATEGORIES: Exclude<CategoryName, 'All'>[] = [
  'Karungali Malas',
  'Japmalas',
  'Rudraksha',
  'Pooja Essentials',
  'Combo Sets',
];
