
import { NextResponse } from "next/server";

type DayPlan = {
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
};

const destinations: Record<string, DayPlan[]> = {
  ooty: [
    {
      title: "Ooty Lake and Gardens",
      morning: "Visit Ooty Botanical Garden and explore its beautiful gardens.",
      afternoon: "Enjoy boating at Ooty Lake.",
      evening: "Visit Ooty Rose Garden.",
    },
    {
      title: "Mountain Views",
      morning: "Visit Doddabetta Peak for panoramic mountain views.",
      afternoon: "Explore a local tea factory and learn about tea production.",
      evening: "Walk through Ooty town and enjoy local food.",
    },
    {
      title: "Nature and Waterfalls",
      morning: "Visit Pykara Lake.",
      afternoon: "Explore Pykara Waterfalls.",
      evening: "Visit the Pine Forest and enjoy the scenery.",
    },
  ],
  goa: [
    {
      title: "North Goa Beaches",
      morning: "Visit Baga Beach.",
      afternoon: "Explore Calangute Beach and enjoy beach activities.",
      evening: "Watch the sunset at Anjuna Beach.",
    },
    {
      title: "History and Culture",
      morning: "Visit Fort Aguada.",
      afternoon: "Explore Basilica of Bom Jesus and Old Goa.",
      evening: "Enjoy the atmosphere at Panjim waterfront.",
    },
    {
      title: "South Goa",
      morning: "Visit Colva Beach.",
      afternoon: "Explore Benaulim Beach.",
      evening: "Relax at Palolem Beach.",
    },
  ],
  chennai: [
    {
      title: "City and Beach",
      morning: "Visit Marina Beach.",
      afternoon: "Explore Fort St. George.",
      evening: "Enjoy the sunset at Elliot's Beach.",
    },
    {
      title: "Culture and Heritage",
      morning: "Visit Kapaleeshwarar Temple.",
      afternoon: "Explore Government Museum, Egmore.",
      evening: "Visit Santhome Basilica.",
    },
    {
      title: "Nature and Shopping",
      morning: "Visit Guindy National Park.",
      afternoon: "Explore Valluvar Kottam.",
      evening: "Enjoy shopping and food in T. Nagar.",
    },
  ],
  madurai: [
    {
      title: "Temple City",
      morning: "Visit the famous Meenakshi Amman Temple.",
      afternoon: "Explore Thirumalai Nayakkar Mahal.",
      evening: "Visit the historic streets around the temple.",
    },
    {
      title: "History and Heritage",
      morning: "Visit Gandhi Memorial Museum.",
      afternoon: "Explore Vandiyur Mariamman Teppakulam.",
      evening: "Enjoy traditional Madurai food.",
    },
    {
      title: "Nearby Attractions",
      morning: "Visit Thiruparankundram Murugan Temple.",
      afternoon: "Explore Azhagar Kovil.",
      evening: "Enjoy a relaxed evening in Madurai.",
    },
  ],
  manali: [
    {
      title: "Manali Town",
      morning: "Visit Hadimba Devi Temple.",
      afternoon: "Explore Old Manali.",
      evening: "Walk along Mall Road.",
    },
    {
      title: "Mountain Adventures",
      morning: "Visit Solang Valley.",
      afternoon: "Enjoy adventure activities, subject to weather conditions.",
      evening: "Relax and enjoy mountain views.",
    },
    {
      title: "Nature and Culture",
      morning: "Visit Vashisht Temple and hot springs.",
      afternoon: "Explore Naggar Castle.",
      evening: "Enjoy the local cafes and mountain scenery.",
    },
  ],
  kerala: [
    {
      title: "Munnar Hills",
      morning: "Visit Mattupetty Dam.",
      afternoon: "Explore Eravikulam National Park.",
      evening: "Enjoy tea garden views.",
    },
    {
      title: "Nature and Water",
      morning: "Visit Alleppey backwaters.",
      afternoon: "Enjoy a backwater boat experience.",
      evening: "Relax near the waterfront.",
    },
    {
      title: "Waterfalls and Culture",
      morning: "Visit Athirappilly Waterfalls.",
      afternoon: "Explore local Kerala villages.",
      evening: "Enjoy traditional Kerala cuisine.",
    },
  ],
  pondicherry: [
    {
      title: "French Quarter",
      morning: "Explore White Town and its French-style streets.",
      afternoon: "Visit Sri Aurobindo Ashram.",
      evening: "Relax at Rock Beach.",
    },
    {
      title: "Beaches and Cafes",
      morning: "Visit Paradise Beach.",
      afternoon: "Explore Serenity Beach.",
      evening: "Enjoy cafes in White Town.",
    },
    {
      title: "Culture and Nature",
      morning: "Visit Auroville and Matrimandir viewing area.",
      afternoon: "Explore local art shops.",
      evening: "Enjoy a peaceful beach walk.",
    },
  ],
  jaipur: [
    {
      title: "Royal Jaipur",
      morning: "Visit Amber Fort.",
      afternoon: "Explore City Palace.",
      evening: "Visit Hawa Mahal.",
    },
    {
      title: "Historic Attractions",
      morning: "Explore Jantar Mantar.",
      afternoon: "Visit Nahargarh Fort.",
      evening: "Explore local markets.",
    },
    {
      title: "Culture and Shopping",
      morning: "Visit Albert Hall Museum.",
      afternoon: "Explore Jaigarh Fort.",
      evening: "Enjoy traditional Rajasthani food.",
    },
  ],
  delhi: [
    {
      title: "Historic Delhi",
      morning: "Visit Red Fort.",
      afternoon: "Explore Jama Masjid.",
      evening: "Visit India Gate.",
    },
    {
      title: "Culture and Heritage",
      morning: "Visit Qutub Minar.",
      afternoon: "Explore Humayun's Tomb.",
      evening: "Visit Lotus Temple.",
    },
    {
      title: "Modern Delhi",
      morning: "Visit Akshardham Temple.",
      afternoon: "Explore National Museum.",
      evening: "Enjoy shopping at Connaught Place.",
    },
  ],
  mumbai: [
    {
      title: "Mumbai Highlights",
      morning: "Visit Gateway of India.",
      afternoon: "Explore Chhatrapati Shivaji Maharaj Vastu Sangrahalaya.",
      evening: "Enjoy the sunset at Marine Drive.",
    },
    {
      title: "City Exploration",
      morning: "Visit Elephanta Caves, subject to ferry availability.",
      afternoon: "Explore Colaba Causeway.",
      evening: "Visit Bandra Bandstand.",
    },
    {
      title: "Culture and Nature",
      morning: "Visit Siddhivinayak Temple.",
      afternoon: "Explore Hanging Gardens.",
      evening: "Enjoy Juhu Beach.",
    },
  ],
  singapore: [
    {
      title: "Marina Bay",
      morning: "Visit Gardens by the Bay.",
      afternoon: "Explore Marina Bay Sands area.",
      evening: "Watch the Spectra light and water show, subject to schedule.",
    },
    {
      title: "Island Adventure",
      morning: "Explore Sentosa Island.",
      afternoon: "Visit Universal Studios Singapore if tickets are available.",
      evening: "Relax at Siloso Beach.",
    },
    {
      title: "City and Culture",
      morning: "Explore Chinatown.",
      afternoon: "Visit Little India.",
      evening: "Explore Clarke Quay.",
    },
  ],
  paris: [
    {
      title: "Paris Icons",
      morning: "Visit the Eiffel Tower.",
      afternoon: "Explore the Louvre Museum.",
      evening: "Enjoy a Seine River cruise.",
    },
    {
      title: "Historic Paris",
      morning: "Visit Notre-Dame Cathedral area.",
      afternoon: "Explore the Latin Quarter.",
      evening: "Walk along the Champs-Élysées.",
    },
    {
      title: "Art and Culture",
      morning: "Visit Montmartre.",
      afternoon: "Explore Sacré-Cœur Basilica.",
      evening: "Enjoy a walk near the Seine.",
    },
  ],
  london: [
    {
      title: "Royal London",
      morning: "Visit Buckingham Palace.",
      afternoon: "Explore Westminster Abbey.",
      evening: "See Big Ben and the Houses of Parliament.",
    },
    {
      title: "Museums and Markets",
      morning: "Visit the British Museum.",
      afternoon: "Explore Covent Garden.",
      evening: "Visit Trafalgar Square.",
    },
    {
      title: "River and City",
      morning: "Explore Tower of London.",
      afternoon: "Walk across Tower Bridge.",
      evening: "Enjoy views of the River Thames.",
    },
  ],
  dubai: [
    {
      title: "Modern Dubai",
      morning: "Visit Burj Khalifa.",
      afternoon: "Explore Dubai Mall.",
      evening: "Watch the Dubai Fountain show, subject to schedule.",
    },
    {
      title: "Old Dubai",
      morning: "Explore Al Fahidi Historical Neighbourhood.",
      afternoon: "Visit Dubai Museum area and traditional souks.",
      evening: "Enjoy an abra ride across Dubai Creek.",
    },
    {
      title: "Desert Experience",
      morning: "Relax at Jumeirah Beach.",
      afternoon: "Explore Palm Jumeirah.",
      evening: "Consider a desert safari with advance booking.",
    },
  ],
  tokyo: [
    {
      title: "Traditional Tokyo",
      morning: "Visit Senso-ji Temple in Asakusa.",
      afternoon: "Explore Ueno Park.",
      evening: "Visit Akihabara.",
    },
    {
      title: "Modern Tokyo",
      morning: "Explore Shibuya Crossing.",
      afternoon: "Visit Meiji Jingu Shrine.",
      evening: "Explore Shinjuku.",
    },
    {
      title: "Culture and Shopping",
      morning: "Visit Tsukiji Outer Market.",
      afternoon: "Explore teamLab Planets, subject to ticket availability.",
      evening: "Enjoy Tokyo city views.",
    },
  ],
  bali: [
    {
      title: "Ubud Nature",
      morning: "Explore Tegallalang Rice Terraces.",
      afternoon: "Visit Ubud Monkey Forest.",
      evening: "Explore Ubud Art Market.",
    },
    {
      title: "Temples and Coast",
      morning: "Visit Tirta Empul Temple.",
      afternoon: "Explore Tegenungan Waterfall.",
      evening: "Visit a beach in Seminyak.",
    },
    {
      title: "Bali Beaches",
      morning: "Explore Nusa Dua Beach.",
      afternoon: "Visit Uluwatu Temple.",
      evening: "Enjoy the coastal sunset.",
    },
  ],
};

function findDestination(destination: string): DayPlan[] | undefined {
  const normalized = destination.toLowerCase().trim();

  const match = Object.entries(destinations).find(([key]) =>
    normalized.includes(key)
  );

  return match?.[1];
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { destination, budget, duration, travelers, interests } = body;

    if (!destination || !budget || !duration || !travelers || !interests) {
      return NextResponse.json(
        { error: "Please provide all trip details." },
        { status: 400 }
      );
    }

    const match = String(duration).match(/\d+/);
    const numberOfDays = Math.min(
      14,
      Math.max(1, match ? Number(match[0]) : 3)
    );

    const places = findDestination(String(destination));

    const fallback: DayPlan[] = [
      {
        title: `Explore ${destination}`,
        morning: `Research and visit a well-known landmark in ${destination}.`,
        afternoon: `Explore a popular local attraction or cultural site in ${destination}.`,
        evening: `Enjoy a local food area or scenic public place in ${destination}.`,
      },
      {
        title: `Culture and Experiences in ${destination}`,
        morning: `Discover a museum, heritage site or historic attraction in ${destination}.`,
        afternoon: `Explore local markets and try regional food.`,
        evening: `Visit a popular viewpoint or public area in ${destination}.`,
      },
      {
        title: `Nature and Local Life in ${destination}`,
        morning: `Explore a nearby park, garden or nature attraction.`,
        afternoon: `Visit another recommended sightseeing location in ${destination}.`,
        evening: `Enjoy a relaxed evening and local cuisine.`,
      },
    ];

    const itinerary = places || fallback;

    const days = Array.from({ length: numberOfDays }, (_, index) => {
      const activity = itinerary[index % itinerary.length];

      return {
        day: index + 1,
        title: `Day ${index + 1}: ${activity.title}`,
        morning: activity.morning,
        afternoon: activity.afternoon,
        evening: activity.evening,
      };
    });

    const interestsText = Array.isArray(interests)
      ? interests.join(", ")
      : String(interests);

    const tripPlan = {
      tripTitle: `${numberOfDays}-Day ${destination} Trip`,
      destination,
      overview: `A sample travel itinerary for ${travelers} traveller(s). Your interests: ${interestsText}.`,
      days,
      budgetBreakdown: {
        transport: "Approximately 25% of your total budget",
        accommodation: "Approximately 30% of your total budget",
        food: "Approximately 20% of your total budget",
        activities: "Approximately 25% of your total budget",
        total: String(budget),
      },
      travelTips: [
        "Check attraction opening hours before visiting.",
        "Verify ticket prices and transport costs before travelling.",
        "Plan travel time between attractions.",
        "Keep some extra money for unexpected expenses.",
      ],
    };

    return NextResponse.json({
      success: true,
      mode: "free-mock",
      trip: tripPlan,
    });
  } catch (error) {
    console.error("Trip generation error:", error);

    return NextResponse.json(
      { error: "Unable to generate your trip. Please try again." },
      { status: 500 }
    );
  }
}
