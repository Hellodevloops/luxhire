import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Diamond, TrendingUp, MapPin, ArrowRight } from "lucide-react";

const luxurySegments = [
  {
    name: "Fashion & Apparel",
    description: "The big leagues - iconic fashion houses where one bag costs more than most people's monthly salary",
    brands: ["Louis Vuitton", "Gucci", "Dior", "Prada", "Burberry", "Hermès", "Valentino", "Golden Goose", "Balenciaga"],
    pitch: "Work with clothes that make people feel like royalty"
  },
  {
    name: "Watches & Jewelry",
    description: "Timepieces and jewelry that people pass down for generations - this is legacy stuff",
    brands: ["Rolex", "Omega", "Cartier", "Tiffany & Co.", "Chopard", "TAG Heuer"],
    pitch: "Sell pieces that become family heirlooms"
  },
  {
    name: "Beauty & Cosmetics",
    description: "Premium skincare and fragrances - products that make people feel their best",
    brands: ["Estée Lauder", "La Mer", "Chanel Beauty", "Tom Ford Beauty", "Charlotte Tilbury"],
    pitch: "Help people look and feel like celebrities"
  },
  {
    name: "Luxury Hospitality",
    description: "Five-star experiences where service is an art form - the big hotel names",
    brands: ["Taj Hotels", "Oberoi Group", "Four Seasons", "Ritz-Carlton", "St. Regis"],
    pitch: "Create unforgettable experiences for the elite"
  },
  {
    name: "Designer & Couture",
    description: "India's finest couture houses - bridal wear, occasion wear, and bespoke fashion for the elite",
    brands: ["Sabyasachi", "Manish Malhotra", "Abu Jani Sandeep Khosla", "Tarun Tahiliani", "Anita Dongre"],
    pitch: "Be part of India's biggest celebrations and most special moments"
  },
  {
    name: "Luxury Retail & Department Stores",
    description: "Premium multi-brand destinations where luxury shopping becomes an experience",
    brands: ["Galleries Lafayette", "DLF Emporio", "Palladium", "The Chanakya"],
    pitch: "Work in spaces where every brand is a legend"
  },
];

const majorCities = [
  "Mumbai", "Delhi NCR", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad"
];

export default function LuxuryIndustry() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <Diamond className="h-4 w-4" />
          <span>Module 2</span>
        </div>
        <h1 className="module-title">Know the Game You're Playing</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          You can't sell what you don't understand. This industry is booming, the money is 
          insane, and the opportunities are everywhere. Learn this, and you'll sound like an 
          insider - not just another recruiter.
        </p>
      </div>

      {/* The Opportunity */}
      <section className="content-card">
        <h2 className="section-title">Why Luxury is THE Place to Be Right Now</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Here's the deal: India's luxury market is worth $8-10 billion and growing 10-15% every year. 
          More millionaires are being minted daily, and they all want luxury stuff. That means more 
          stores, more jobs, and more placements for us. This is a gold rush - and you're in the right place.
        </p>
        <div className="highlight-box mt-6">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-gold" />
            Why This Industry is Exploding
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>• HNIs and Ultra HNIs are multiplying - more rich people = more luxury demand</li>
            <li>• Young professionals (25-40) are spending big on brands that matter</li>
            <li>• Every mall wants luxury brands - Tier 2 cities are joining the party</li>
            <li>• People don't just buy products anymore - they buy experiences and stories</li>
            <li>• Instagram and influencers are making everyone want luxury lifestyle</li>
          </ul>
        </div>
      </section>

      {/* Luxury Segments */}
      <section className="content-card">
        <h2 className="section-title">Your Hunting Grounds - Know the Segments</h2>
        <p className="text-muted-foreground mb-6">
          Each segment has its own vibe. Learn these, and you can pitch candidates like you've 
          worked in the industry for years. Use the "pitch" for each when selling the opportunity.
        </p>
        <div className="space-y-6">
          {luxurySegments.map((segment, index) => (
            <div key={index} className="border-b border-border pb-6 last:border-0 last:pb-0">
              <h3 className="font-semibold font-display text-lg mb-2">{segment.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{segment.description}</p>
              <p className="text-sm text-gold font-medium mb-3">💡 Pitch it: "{segment.pitch}"</p>
              <div className="flex flex-wrap gap-2">
                {segment.brands.map((brand) => (
                  <span key={brand} className="brand-tag">{brand}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What Brands Want */}
      <section className="content-card">
        <h2 className="section-title">What Luxury Customers Actually Want</h2>
        <p className="text-muted-foreground mb-6">
          This is your secret weapon. When you know what the end customer expects, you can 
          spot the right candidates a mile away - and pitch the role like a pro.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">VIP Treatment (Always)</h3>
            <p className="text-xs text-muted-foreground mt-1">
              They want to feel special - remembered by name, preferences noted, treated like royalty every single time
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Walking Encyclopedias</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Staff must know EVERYTHING - materials, history, craftsmanship. Rich people ask deep questions.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Exclusivity & Discretion</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Privacy is everything. VIP rooms, early access to collections, no gossip - ever.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Looking the Part</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Perfect grooming, elegant speech, zero sloppiness. You represent a billion-dollar brand.
            </p>
          </div>
        </div>
      </section>

      {/* Geographic Presence */}
      <section className="content-card">
        <h2 className="section-title flex items-center gap-2">
          <MapPin className="h-5 w-5 text-gold" />
          Where the Money Is
        </h2>
        <p className="text-muted-foreground mb-4">
          Most opportunities are in these cities. But here's the insider tip: Tier 2 cities are 
          opening up FAST. Early movers who build candidate networks there will win big.
        </p>
        <div className="flex flex-wrap gap-2">
          {majorCities.map((city) => (
            <span key={city} className="px-4 py-2 bg-secondary rounded-lg text-sm font-medium">
              {city}
            </span>
          ))}
        </div>
        <p className="text-sm text-gold mt-4">🔥 Hot Tip: Chandigarh, Jaipur, Lucknow are the next frontier!</p>
      </section>

      {/* Why This is Different */}
      <section className="content-card">
        <h2 className="section-title">Why Luxury Hiring is a Different Beast</h2>
        <p className="text-muted-foreground mb-4">
          This isn't regular retail recruiting. Understand this, and you'll know exactly what 
          to look for - and how to pitch these roles to make candidates excited.
        </p>
        <div className="space-y-4 mt-4">
          <div className="flex gap-4">
            <span className="step-number">1</span>
            <div>
              <h3 className="font-semibold">They're Not Hiring "Salespeople"</h3>
              <p className="text-sm text-muted-foreground mt-1">
                They want Brand Ambassadors - people who BECOME the brand. Tell candidates: 
                "You won't be a salesperson, you'll be the face of [Brand Name]"
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="step-number">2</span>
            <div>
              <h3 className="font-semibold">Big Money Conversations</h3>
              <p className="text-sm text-muted-foreground mt-1">
                These aren't ₹500 transactions. We're talking ₹50K to ₹50 Lakhs+. 
                Pitch it: "You'll handle deals bigger than most people's annual salary"
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="step-number">3</span>
            <div>
              <h3 className="font-semibold">Celebrity Clientele</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Your candidates will serve HNIs, Bollywood celebs, industrialists. 
                Pitch it: "Your customers will be the people everyone wants to be"
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="step-number">4</span>
            <div>
              <h3 className="font-semibold">World-Class Training</h3>
              <p className="text-sm text-muted-foreground mt-1">
                These brands invest HEAVILY in their people. Paris trips, global training, real career paths. 
                Pitch it: "They'll fly you abroad just for training - that's how serious they are"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" asChild>
          <Link to="/">← Welcome</Link>
        </Button>
        <Button asChild className="gap-2">
          <Link to="/call-process">
            Next: 5-Step Call Process
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
