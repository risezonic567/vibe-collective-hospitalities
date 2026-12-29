// Destinations, hotels aur packages ka saara data isi file mein.
// seo = meta title/description. schema = us page ke schema mein extra fields.
import { media } from "@/data/media";
import { site } from "@/config/site";

export const pageSeo = {
  holidays: { title: "Holiday Packages", description: "Holiday packages and hotel stays across India." },
  hotels: { title: "Hotels and Resorts", description: "Browse hotels and resorts by city and send an enquiry." },
};

const list = [
  {
    city: "Goa",
    slug: "goa",
    intro: "Beaches, old Portuguese quarters and an easy pace.",
    bestTime: "November to February",
    idealStay: "3–4 nights",
    reach: [
      "By air: Dabolim or Mopa airport.",
      "By train: Madgaon or Thivim."
    ],
    things: [
      "Calangute, Baga and Anjuna beaches",
      "Fort Aguada",
      "Churches of Old Goa",
      "Fontainhas"
    ],
    hotels: [
      {
        name: "Cielorra Heritage Villa, Anjuna",
        slug: "cielorra-heritage-villa-anjuna",
        features: [],
        description: "",
        seo: {
          title: "Cielorra Heritage Villa, Anjuna | Hotel in Goa",
          description: "Stay at Cielorra Heritage Villa, Anjuna, Goa. See features and send an enquiry."
        },
        schema: {}
      },
      {
        name: "Cielorra Villas Assagao",
        slug: "cielorra-villas-assagao",
        features: [],
        description: "",
        seo: {
          title: "Cielorra Villas Assagao | Hotel in Goa",
          description: "Stay at Cielorra Villas Assagao, Goa. See features and send an enquiry."
        },
        schema: {}
      },
      {
        name: "Cielorra Villas Calangute Beach",
        slug: "cielorra-villas-calangute-beach",
        features: [],
        description: "",
        seo: {
          title: "Cielorra Villas Calangute Beach | Hotel in Goa",
          description: "Stay at Cielorra Villas Calangute Beach, Goa. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [
      {
        title: "Goa Beach Escape",
        nights: 3,
        tags: [
          "Honeymoon",
          "Family"
        ],
        slug: "goa-beach-escape",
        price: "",
        features: [],
        itinerary: [],
        inclusions: [],
        exclusions: [],
        seo: {
          title: "Goa Beach Escape | 3 Nights Goa Package",
          description: "Goa Beach Escape: a 3 night holiday package in Goa. Send an enquiry."
        },
        schema: {}
      }
    ],
    seo: {
      title: "Goa Holiday Packages and Hotels",
      description: "Plan your Goa holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Manali",
    slug: "manali",
    intro: "A Himalayan town with river valleys, pine forests and snow views.",
    bestTime: "March to June; December to February for snow",
    idealStay: "4–5 nights",
    reach: [
      "By air: Bhuntar airport, about 50 km away.",
      "By road: overnight from Delhi or Chandigarh."
    ],
    things: [
      "Hadimba Temple",
      "Old Manali",
      "Solang Valley",
      "Atal Tunnel and Sissu"
    ],
    hotels: [
      {
        name: "Sparklyn View",
        slug: "sparklyn-view",
        features: [],
        description: "",
        seo: {
          title: "Sparklyn View | Hotel in Manali",
          description: "Stay at Sparklyn View, Manali. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [
      {
        title: "Manali Mountain Retreat",
        nights: 5,
        tags: [
          "Honeymoon"
        ],
        slug: "manali-mountain-retreat",
        price: "",
        features: [],
        itinerary: [],
        inclusions: [],
        exclusions: [],
        seo: {
          title: "Manali Mountain Retreat | 5 Nights Manali Package",
          description: "Manali Mountain Retreat: a 5 night holiday package in Manali. Send an enquiry."
        },
        schema: {}
      }
    ],
    seo: {
      title: "Manali Holiday Packages and Hotels",
      description: "Plan your Manali holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Jaipur",
    slug: "jaipur",
    intro: "Rajasthan’s Pink City of forts, palaces and bazaars.",
    bestTime: "October to March",
    idealStay: "2–3 nights",
    reach: [
      "By air: Jaipur International Airport.",
      "By train or road from Delhi."
    ],
    things: [
      "Amber Fort",
      "Hawa Mahal",
      "City Palace",
      "Jantar Mantar"
    ],
    hotels: [
      {
        name: "Crestmont Ashapurna",
        slug: "crestmont-ashapurna",
        features: [],
        description: "",
        seo: {
          title: "Crestmont Ashapurna | Hotel in Jaipur",
          description: "Stay at Crestmont Ashapurna, Jaipur. See features and send an enquiry."
        },
        schema: {}
      },
      {
        name: "Crestmont Royals",
        slug: "crestmont-royals",
        features: [],
        description: "",
        seo: {
          title: "Crestmont Royals | Hotel in Jaipur",
          description: "Stay at Crestmont Royals, Jaipur. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [
      {
        title: "Jaipur Royal Heritage",
        nights: 2,
        tags: [
          "Family",
          "Weekend"
        ],
        slug: "jaipur-royal-heritage",
        price: "",
        features: [],
        itinerary: [],
        inclusions: [],
        exclusions: [],
        seo: {
          title: "Jaipur Royal Heritage | 2 Nights Jaipur Package",
          description: "Jaipur Royal Heritage: a 2 night holiday package in Jaipur. Send an enquiry."
        },
        schema: {}
      }
    ],
    seo: {
      title: "Jaipur Holiday Packages and Hotels",
      description: "Plan your Jaipur holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Udaipur",
    slug: "udaipur",
    intro: "A city of lakes and palaces, suited to slow holidays.",
    bestTime: "October to March",
    idealStay: "2–3 nights",
    reach: [
      "By air: Maharana Pratap Airport.",
      "By train: Udaipur City."
    ],
    things: [
      "City Palace",
      "Lake Pichola boat ride",
      "Sajjangarh",
      "Jagdish Temple"
    ],
    hotels: [
      {
        name: "Crestmont Admire",
        slug: "crestmont-admire",
        features: [],
        description: "",
        seo: {
          title: "Crestmont Admire | Hotel in Udaipur",
          description: "Stay at Crestmont Admire, Udaipur. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [],
    seo: {
      title: "Udaipur Holiday Packages and Hotels",
      description: "Plan your Udaipur holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Corbett",
    slug: "corbett",
    intro: "Jungle safaris and riverside stays in Uttarakhand.",
    bestTime: "November to June",
    idealStay: "2 nights",
    reach: [
      "By train: Ramnagar.",
      "By air: Pantnagar airport."
    ],
    things: [
      "Jeep safari",
      "Canter safari",
      "Garjiya Devi Temple",
      "Corbett Falls"
    ],
    hotels: [
      {
        name: "Onyxx Nature Resort",
        slug: "onyxx-nature-resort",
        features: [],
        description: "",
        seo: {
          title: "Onyxx Nature Resort | Hotel in Corbett",
          description: "Stay at Onyxx Nature Resort, Corbett. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [
      {
        title: "Corbett Wildlife Break",
        nights: 2,
        tags: [
          "Weekend",
          "Wildlife"
        ],
        slug: "corbett-wildlife-break",
        price: "",
        features: [],
        itinerary: [],
        inclusions: [],
        exclusions: [],
        seo: {
          title: "Corbett Wildlife Break | 2 Nights Corbett Package",
          description: "Corbett Wildlife Break: a 2 night holiday package in Corbett. Send an enquiry."
        },
        schema: {}
      }
    ],
    seo: {
      title: "Corbett Holiday Packages and Hotels",
      description: "Plan your Corbett holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Mumbai",
    slug: "mumbai",
    intro: "India’s coastal city of heritage buildings and sea fronts.",
    bestTime: "November to February",
    idealStay: "2 nights",
    reach: [
      "By air: Mumbai airport.",
      "By train: CSMT or Mumbai Central."
    ],
    things: [
      "Gateway of India",
      "Marine Drive",
      "Elephanta Caves"
    ],
    hotels: [
      {
        name: "Vicoh Grand",
        slug: "vicoh-grand",
        features: [],
        description: "",
        seo: {
          title: "Vicoh Grand | Hotel in Mumbai",
          description: "Stay at Vicoh Grand, Mumbai. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [],
    seo: {
      title: "Mumbai Holiday Packages and Hotels",
      description: "Plan your Mumbai holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Delhi",
    slug: "delhi",
    intro: "The capital, with Mughal monuments and busy bazaars.",
    bestTime: "October to March",
    idealStay: "2 nights",
    reach: [
      "By air: Indira Gandhi International Airport.",
      "By train: New Delhi station."
    ],
    things: [
      "Red Fort",
      "Qutub Minar",
      "Humayun’s Tomb"
    ],
    hotels: [
      {
        name: "Crestmont Nirvana",
        slug: "crestmont-nirvana",
        features: [],
        description: "",
        seo: {
          title: "Crestmont Nirvana | Hotel in Delhi",
          description: "Stay at Crestmont Nirvana, Delhi. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [],
    seo: {
      title: "Delhi Holiday Packages and Hotels",
      description: "Plan your Delhi holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Dehradun",
    slug: "dehradun",
    intro: "A valley city near the Himalayan foothills.",
    bestTime: "March to June; September to November",
    idealStay: "2 nights",
    reach: [
      "By air: Jolly Grant airport.",
      "By train: Dehradun station."
    ],
    things: [
      "Robber’s Cave",
      "Sahastradhara",
      "Forest Research Institute"
    ],
    hotels: [
      {
        name: "Crestmont Sunshine",
        slug: "crestmont-sunshine",
        features: [],
        description: "",
        seo: {
          title: "Crestmont Sunshine | Hotel in Dehradun",
          description: "Stay at Crestmont Sunshine, Dehradun. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [],
    seo: {
      title: "Dehradun Holiday Packages and Hotels",
      description: "Plan your Dehradun holiday with packages, stays and things to do."
    },
    schema: {}
  },
  {
    city: "Ranikhet",
    slug: "ranikhet",
    intro: "A quiet hill station in Kumaon with pine forests.",
    bestTime: "March to June; September to November",
    idealStay: "2–3 nights",
    reach: [
      "By train: Kathgodam, then by road."
    ],
    things: [
      "Jhula Devi Temple",
      "Chaubatia Gardens",
      "Kumaon Regimental Museum"
    ],
    hotels: [
      {
        name: "Crestmont Snowview",
        slug: "crestmont-snowview",
        features: [],
        description: "",
        seo: {
          title: "Crestmont Snowview | Hotel in Ranikhet",
          description: "Stay at Crestmont Snowview, Ranikhet. See features and send an enquiry."
        },
        schema: {}
      }
    ],
    packages: [],
    seo: {
      title: "Ranikhet Holiday Packages and Hotels",
      description: "Plan your Ranikhet holiday with packages, stays and things to do."
    },
    schema: {}
  }
];

export const destinations = list.map((d, i) => {
  const image = d.image || media.home.moments[i % media.home.moments.length].url;
  const extra = { city: d.city, citySlug: d.slug };
  return {
    ...d,
    image,
    hotels: d.hotels.map((h) => ({ ...h, ...extra, image: h.image || image })),
    packages: d.packages.map((p) => ({ ...p, ...extra, image: p.image || image })),
  };
});

export const allHotels = destinations.flatMap((d) => d.hotels);
export const allPackages = destinations.flatMap((d) => d.packages);
export const getDestination = (slug) => destinations.find((d) => d.slug === slug);
export const getHotel = (slug) => allHotels.find((h) => h.slug === slug);
export const getPackage = (slug) => allPackages.find((p) => p.slug === slug);
export const holidays = destinations.map((d) => ({ city: d.city, slug: d.slug, packages: d.packages.map((p) => p.title), hotels: d.hotels.map((h) => h.name) }));

// ---------- Schema (har page ka data se alag banta hai) ----------
const url = (path) => `${site.url}${path}`;
const base = (type, item, path, name) => ({ "@context": "https://schema.org", "@type": type, name, description: item.seo.description, url: url(path) });
const inCity = (city) => ({ "@type": "PostalAddress", addressLocality: city, addressCountry: "IN" });

export const destinationSchema = (d) => ({
  ...base("TouristDestination", d, `/holiday-destinations/${d.slug}`, d.city),
  includesAttraction: d.things.map((name) => ({ "@type": "TouristAttraction", name })),
  ...d.schema,
});

export const hotelSchema = (h) => ({
  ...base("Hotel", h, `/hotels/${h.slug}`, h.name),
  address: inCity(h.city),
  ...(h.features.length && { amenityFeature: h.features.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })) }),
  ...h.schema,
});

export const packageSchema = (p) => ({
  ...base("TouristTrip", p, `/packages/${p.slug}`, p.title),
  ...(p.itinerary.length && { itinerary: { "@type": "ItemList", itemListElement: p.itinerary.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) } }),
  ...p.schema,
});