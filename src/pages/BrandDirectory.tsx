import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

const brandDirectory = [
  {
    category: "Fashion & Leather Goods",
    brands: [
      {
        name: "Louis Vuitton",
        description: "The big daddy of luxury. French fashion house, part of LVMH. Everyone knows the logo.",
        culture: "Excellence-obsessed, structured training, serious career paths",
        typicalRoles: ["Client Advisor", "Store Manager", "Visual Merchandiser"],
        candidateProfile: "Polished, great communicator, lives and breathes luxury",
        pitchTip: "They'll train you like no one else - LV creates luxury professionals",
      },
      {
        name: "Gucci",
        description: "Italian, bold, loud, and proud. Part of Kering. The cool kid of luxury.",
        culture: "Creative, fashion-forward, loves personality",
        typicalRoles: ["Sales Associate", "Client Advisor", "Clienteling Specialist"],
        candidateProfile: "Fashion-obsessed, confident, has their own style",
        pitchTip: "If you want to work with people who actually GET fashion, this is it",
      },
      {
        name: "Hermès",
        description: "The pinnacle. French craftsmanship. Birkin bags. Need we say more?",
        culture: "Artisanal focus, long-term thinking, quietly exclusive",
        typicalRoles: ["Sales Associate", "Store Manager"],
        candidateProfile: "Mature, patient, deep knowledge, no flashiness",
        pitchTip: "This is the brand people ASPIRE to work for - true luxury elite",
      },
      {
        name: "Burberry",
        description: "British luxury, iconic trench coats, the famous check. Classic with an edge.",
        culture: "British heritage, inclusive, innovation-focused",
        typicalRoles: ["Sales Consultant", "Department Manager", "Store Manager"],
        candidateProfile: "Well-groomed, articulate, appreciates British style",
        pitchTip: "British brand = global reputation + great growth in India",
      },
      {
        name: "Dior",
        description: "French elegance personified. Haute couture, ready-to-wear, beauty empire.",
        culture: "Elegant, feminine, strong heritage storytelling",
        typicalRoles: ["Beauty Advisor", "Fashion Advisor", "Boutique Manager"],
        candidateProfile: "Sophisticated, knows French fashion history",
        pitchTip: "Dior means working with true fashion royalty",
      },
      {
        name: "Prada",
        description: "Italian luxury with intellectual edge. Innovative designs, iconic nylon.",
        culture: "Artistic sensibility, thinks differently",
        typicalRoles: ["Client Advisor", "Store Supervisor"],
        candidateProfile: "Fashion-forward, curious, thinks outside the box",
        pitchTip: "For people who want luxury with brain - not just beauty",
      },
      {
        name: "Valentino",
        description: "Italian haute couture, iconic red. Romance meets rock and roll.",
        culture: "Bold elegance, Italian craftsmanship, fashion-forward",
        typicalRoles: ["Client Advisor", "Sales Associate", "Store Manager"],
        candidateProfile: "Fashion-passionate, loves bold statements, refined taste",
        pitchTip: "Work with a brand that defines red-carpet glamour",
      },
      {
        name: "Golden Goose",
        description: "Italian luxury sneakers with a rebellious edge. Distressed is the new perfect.",
        culture: "Creative, youthful, celebrates imperfection",
        typicalRoles: ["Sales Associate", "Client Advisor", "Store Manager"],
        candidateProfile: "Street-style savvy, connects with younger luxury buyers",
        pitchTip: "Where luxury meets streetwear - the coolest brand in the room",
      },
      {
        name: "Balenciaga",
        description: "Spanish origins, now the king of fashion disruption. Avant-garde everything.",
        culture: "Provocative, trendsetting, fearlessly different",
        typicalRoles: ["Client Advisor", "Visual Merchandiser", "Store Manager"],
        candidateProfile: "Fashion-obsessed, gets avant-garde, bold personality",
        pitchTip: "The brand every fashion influencer talks about - be part of it",
      },
      {
        name: "Galleries Lafayette",
        description: "Iconic French department store bringing world's best luxury brands under one roof.",
        culture: "Multi-brand excellence, Parisian retail heritage, client-centric",
        typicalRoles: ["Sales Associate", "Personal Shopper", "Floor Manager", "Client Advisor"],
        candidateProfile: "Multi-brand knowledge, exceptional service, versatile",
        pitchTip: "Learn every luxury brand in one place - ultimate training ground",
      },
    ],
  },
  {
    category: "Watches & Jewelry",
    brands: [
      {
        name: "Rolex",
        description: "THE watch brand. Swiss precision. Status symbol worldwide.",
        culture: "Excellence and tradition, people stay here for decades",
        typicalRoles: ["Watch Specialist", "Sales Advisor", "Boutique Manager"],
        candidateProfile: "Technical knowledge, patient, high integrity",
        pitchTip: "Rolex on your resume = instant credibility forever",
      },
      {
        name: "Cartier",
        description: "French jewelry royalty. 'Jeweler of Kings.' Watches and jewelry.",
        culture: "Heritage-focused, elegant, obsessed with client experience",
        typicalRoles: ["Sales Associate", "Jewelry Specialist", "Store Manager"],
        candidateProfile: "Refined taste, consultative selling, patient",
        pitchTip: "You'll be selling pieces that cost more than cars",
      },
      {
        name: "Tiffany & Co.",
        description: "American icon. That blue box. Engagement rings and celebrations.",
        culture: "Romantic, celebratory, feel-good luxury",
        typicalRoles: ["Sales Professional", "Client Advisor"],
        candidateProfile: "Warm personality, relationship-focused, celebratory energy",
        pitchTip: "You'll be part of people's biggest life moments",
      },
      {
        name: "Omega",
        description: "Swiss precision, James Bond, moon landings. Serious watchmaking.",
        culture: "Innovation, sports partnerships, accessible luxury",
        typicalRoles: ["Watch Advisor", "Boutique Associate"],
        candidateProfile: "Technical aptitude, likes sports/adventure",
        pitchTip: "The watch that went to the moon - sells itself",
      },
      {
        name: "TAG Heuer",
        description: "Swiss watches meet motorsports. F1 heritage. Younger energy.",
        culture: "Dynamic, sporty, youthful",
        typicalRoles: ["Sales Executive", "Brand Ambassador"],
        candidateProfile: "Energetic, sports enthusiast, connects with younger buyers",
        pitchTip: "Perfect for candidates who want luxury without being stuffy",
      },
    ],
  },
  {
    category: "Beauty & Fragrance",
    brands: [
      {
        name: "Estée Lauder",
        description: "American prestige beauty empire. Skincare, makeup, serious R&D.",
        culture: "Innovation-led, science-backed, empowering women",
        typicalRoles: ["Beauty Advisor", "Counter Manager", "Account Executive"],
        candidateProfile: "Beauty-obsessed, skincare knowledge, consultative",
        pitchTip: "They own like 25 brands - massive career mobility",
      },
      {
        name: "La Mer",
        description: "Ultra-luxury skincare. 'Miracle Broth.' Eye-watering prices.",
        culture: "Science meets nature, exclusive, white-glove service",
        typicalRoles: ["Skin Care Specialist", "Counter Manager"],
        candidateProfile: "Skincare expert, handles mature/wealthy clients",
        pitchTip: "You'll work with products that cost ₹50K+ per jar",
      },
      {
        name: "Chanel Beauty",
        description: "French beauty perfection. Iconic fragrances, timeless makeup.",
        culture: "Timeless elegance, Parisian chic, artistry",
        typicalRoles: ["Beauty Advisor", "Makeup Artist", "Fragrance Specialist"],
        candidateProfile: "Makeup artist skills, French luxury appreciation",
        pitchTip: "Chanel = instant prestige on any resume",
      },
      {
        name: "Tom Ford Beauty",
        description: "Luxury beauty for the bold. Intense fragrances, dramatic makeup.",
        culture: "Bold, glamorous, unapologetically confident",
        typicalRoles: ["Beauty Specialist", "Fragrance Consultant"],
        candidateProfile: "Confident, trendy, fragrance knowledge",
        pitchTip: "For candidates who want edgy luxury, not traditional",
      },
    ],
  },
  {
    category: "Luxury Hospitality",
    brands: [
      {
        name: "Taj Hotels",
        description: "Indian luxury royalty. Tata Group. Iconic service across India.",
        culture: "Indian heritage, Tata values, guest obsessed",
        typicalRoles: ["Guest Relations", "Front Office", "F&B Service"],
        candidateProfile: "Warm hospitality, cultural awareness, pride in India",
        pitchTip: "THE Indian luxury hotel brand - national pride",
      },
      {
        name: "The Oberoi Group",
        description: "Indian luxury excellence. Intimate, boutique-style service.",
        culture: "Personalized, attention to micro-details, refined",
        typicalRoles: ["Guest Experience", "Butler Service", "Concierge"],
        candidateProfile: "Discreet, anticipates needs before guests ask",
        pitchTip: "For candidates who want to be the BEST at service",
      },
      {
        name: "Four Seasons",
        description: "Global luxury powerhouse. Exceptional service worldwide.",
        culture: "Golden Rule philosophy, employees are empowered",
        typicalRoles: ["Guest Services", "Concierge", "Front Office Manager"],
        candidateProfile: "Global mindset, proactive problem-solver",
        pitchTip: "Work anywhere in the world with their brand",
      },
      {
        name: "The Ritz-Carlton",
        description: "Legendary service. 'Ladies and Gentlemen serving Ladies and Gentlemen.'",
        culture: "Service excellence, employees treated as professionals",
        typicalRoles: ["Guest Recognition", "Concierge", "Club Lounge"],
        candidateProfile: "Elegant service, photographic memory for details",
        pitchTip: "The gold standard of hospitality training",
      },
    ],
  },
  {
    category: "Designer & Couture",
    brands: [
      {
        name: "Sabyasachi",
        description: "India's most coveted bridal couture. Heritage meets modern luxury. Every bride's dream.",
        culture: "Indian heritage, craftsmanship obsessed, celebrity-loved",
        typicalRoles: ["Client Advisor", "Bridal Consultant", "Store Manager", "Personal Stylist"],
        candidateProfile: "Deep knowledge of Indian fashion, patient, handles VIP clients",
        pitchTip: "Dress India's biggest celebrities and richest families - legacy moments",
      },
      {
        name: "Manish Malhotra",
        description: "Bollywood's favorite designer. Glamour personified. From film to fashion empire.",
        culture: "Bollywood connections, glamorous, celebrity-focused",
        typicalRoles: ["Sales Consultant", "Client Advisor", "Stylist"],
        candidateProfile: "Bollywood-aware, glamour-loving, handles celebrity clients",
        pitchTip: "You'll dress the stars - literally the who's who of Bollywood",
      },
      {
        name: "Abu Jani Sandeep Khosla",
        description: "India's royal couturiers. Embroidery legends. The Ambanis' go-to designers.",
        culture: "Ultra-exclusive, traditional craftsmanship, India's richest clientele",
        typicalRoles: ["Bridal Consultant", "Client Relationship Manager", "Store Manager"],
        candidateProfile: "Understands UHNW clients, discreet, exceptional service skills",
        pitchTip: "Dress India's billionaire families - the absolute elite",
      },
      {
        name: "Tarun Tahiliani",
        description: "India's modern couture pioneer. Concept saris, contemporary bridal.",
        culture: "Design innovation, modern Indian aesthetic, quality-focused",
        typicalRoles: ["Client Advisor", "Bridal Stylist", "Store Supervisor"],
        candidateProfile: "Appreciates design innovation, modern luxury understanding",
        pitchTip: "Work with India's most innovative luxury fashion house",
      },
      {
        name: "Anita Dongre",
        description: "Sustainable luxury Indian wear. Royal weddings. Global recognition.",
        culture: "Sustainability-focused, heritage meets modernity, empowering",
        typicalRoles: ["Sales Associate", "Bridal Consultant", "Store Manager"],
        candidateProfile: "Values-driven, appreciates sustainable fashion, warm personality",
        pitchTip: "The brand that dressed Kate Middleton - global recognition with Indian roots",
      },
    ],
  },
];

export default function BrandDirectory() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDirectory = brandDirectory.map((category) => ({
    ...category,
    brands: category.brands.filter(
      (brand) =>
        brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        brand.description.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter((category) => category.brands.length > 0);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <Building2 className="h-4 w-4" />
          <span>Module 7</span>
        </div>
        <h1 className="module-title">Your Brand Cheat Sheet</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Know these brands inside out. When you can casually drop brand knowledge 
          on a call, candidates trust you instantly. This is your competitive edge.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search brands..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Brand Categories */}
      {filteredDirectory.map((category) => (
        <section key={category.category} className="space-y-4 print-break">
          <h2 className="section-title border-b border-border pb-2">
            {category.category}
          </h2>
          <div className="grid gap-4">
            {category.brands.map((brand) => (
              <div key={brand.name} className="content-card">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {brand.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {brand.description}
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <h4 className="font-semibold text-gold mb-1">Culture</h4>
                    <p className="text-muted-foreground">{brand.culture}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gold mb-1">Typical Roles</h4>
                    <p className="text-muted-foreground">
                      {brand.typicalRoles.join(", ")}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gold mb-1">Ideal Candidate</h4>
                    <p className="text-muted-foreground">{brand.candidateProfile}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-500 mb-1">💡 Pitch Tip</h4>
                    <p className="text-muted-foreground italic">{brand.pitchTip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* No Results */}
      {filteredDirectory.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No brands found matching "{searchTerm}"</p>
          <Button variant="link" onClick={() => setSearchTerm("")}>
            Clear search
          </Button>
        </div>
      )}

      {/* Pro Tips */}
      <section className="content-card">
        <h2 className="section-title">How to Use This Like a Pro</h2>
        <div className="space-y-3 mt-4">
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Sound Like an Insider</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Before calling about a brand, spend 2 minutes here. Drop one specific fact 
              on the call: "Hermès is known for their craftsmanship focus" - instant credibility.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Match Personality to Brand</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Gucci candidates are different from Hermès candidates. Use the culture notes 
              to match the RIGHT people to the RIGHT brands - that's how placements stick.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Use the Pitch Tips</h3>
            <p className="text-xs text-muted-foreground mt-1">
              These are your closing lines. When a candidate hesitates, hit them with the 
              pitch tip: "Bro, Rolex on your resume = instant credibility forever."
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Stay Updated</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Follow brand Instagram accounts. Know what's launching, what's trending. 
              "Did you see the new Gucci collection?" makes you sound connected.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" asChild>
          <Link to="/communication">← Communication</Link>
        </Button>
        <Button asChild className="gap-2">
          <Link to="/checklist">
            Next: Recruiter Checklist
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
