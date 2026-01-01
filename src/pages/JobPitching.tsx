import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Target, ArrowRight, Lightbulb, AlertTriangle } from "lucide-react";

const objections = [
  {
    objection: "I'm not looking for a change right now",
    response: `"Bro, the best opportunities always come when you're not looking! That's literally how the best careers happen.

Look, I'm not saying jump ship today. But this is [Brand Name] we're talking about - these roles don't come often. Just have a conversation, see what's on the table. 15 minutes, that's it.

What's the worst that can happen - you learn what's out there?"`,
  },
  {
    objection: "The salary seems low for my experience",
    response: `"I hear you, man. Let me break it down properly because the base is just part of the story.

With incentives, most people are making [X+20-30%]. Plus you get crazy brand discounts - we're talking 30-50% off luxury products! And honestly, having [Brand] on your resume? That opens doors to ₹10-15 LPA roles in 2-3 years.

Want me to walk you through the complete package?"`,
  },
  {
    objection: "The location doesn't work for me",
    response: `"Got it! Look, let me check what else we have in your preferred area - we work with like 20+ luxury brands so there's usually something.

Also, for the right candidate, many brands actually help with relocation. Where would work best for you? Let me see what I can do."`,
  },
  {
    objection: "I don't have luxury retail experience",
    response: `"That's actually NOT a problem at all! Some of our best placements came from regular retail, hospitality, even airlines.

You already know customer service. Luxury brands will train you on products - that's the easy part. They want people who can connect with customers, and your background shows you can do that.

What made you interested in luxury anyway?"`,
  },
  {
    objection: "I need to think about it / discuss with family",
    response: `"100%, bro. It's a big move - take your time.

Tell you what - let me send you all the details so you have everything for the discussion. JD, company info, the works. 

Let's catch up in 2 days? I'll call you Thursday same time - works?"`,
  },
];

export default function JobPitching() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <Target className="h-4 w-4" />
          <span>Module 4</span>
        </div>
        <h1 className="module-title">Job Pitching Mastery</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Learn how to sell opportunities like a pro. You're not just offering a job - 
          you're offering a life upgrade. Make them feel it.
        </p>
      </div>

      {/* Understanding the Opportunity */}
      <section className="content-card">
        <h2 className="section-title">Before You Pitch: Know Your Opportunity</h2>
        <p className="text-muted-foreground mb-6">
          You cannot sell what you don't understand. Before making calls, ensure you know:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">About the Brand</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Brand history and heritage</li>
              <li>• Their position in the market</li>
              <li>• Work culture and values</li>
              <li>• Growth and expansion plans</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">About the Role</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Key responsibilities</li>
              <li>• Required qualifications</li>
              <li>• Team structure</li>
              <li>• Growth path</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">About the Package</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Base salary range</li>
              <li>• Incentive structure</li>
              <li>• Benefits (insurance, PF, etc.)</li>
              <li>• Perks (discounts, training)</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">About the Location</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Store/boutique address</li>
              <li>• Working hours</li>
              <li>• Team size at location</li>
              <li>• Customer profile</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Matching Candidates */}
      <section className="content-card">
        <h2 className="section-title">Matching Candidate Aspirations to Roles</h2>
        <p className="text-muted-foreground mb-6">
          The best pitches connect the opportunity to what the candidate actually wants.
        </p>
        <div className="space-y-4">
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">For Career Growth Seekers</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Emphasize: Training programs, promotion paths, skill development, 
              international exposure, learning from industry experts.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">For Salary-Focused Candidates</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Emphasize: Total compensation (base + incentives), earning potential, 
              annual increments, performance bonuses.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">For Brand/Prestige Seekers</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Emphasize: Brand heritage, exclusivity, premium work environment, 
              elite clientele, brand ambassador status.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">For Work-Life Balance Seekers</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Emphasize: Fixed working hours, leave policies, supportive management, 
              team culture, stress-free environment.
            </p>
          </div>
        </div>
      </section>

      {/* What Luxury Brands Offer */}
      <section className="content-card">
        <h2 className="section-title flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-gold" />
          Selling Points for Luxury Roles
        </h2>
        <p className="text-muted-foreground mb-6">
          These are the key advantages you can highlight when pitching luxury positions:
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">Brand Prestige</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Work with world-renowned luxury brands</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Association adds value to your career</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Premium work environment</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Training & Development</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Extensive product training</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Soft skills development</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>International training opportunities</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Compensation & Benefits</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Competitive base salary</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Attractive incentive structures</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Brand discounts (often 30-50%)</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Career Growth</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Clear promotion pathways</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Pan-India / international opportunities</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span>
                <span>Transition to corporate roles</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Creating Urgency */}
      <section className="content-card">
        <h2 className="section-title">Creating Urgency (Make Them Feel FOMO)</h2>
        <p className="text-muted-foreground mb-4">
          Don't be pushy, but make them understand this won't wait forever. Be direct about it:
        </p>
        <div className="bg-secondary rounded-lg p-5">
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>"<em>Bro, this role just opened up and they want to close it fast...</em>"</li>
            <li>"<em>I already have 2-3 candidates in the pipeline for this one...</em>"</li>
            <li>"<em>They're interviewing this week only because the store opens next month...</em>"</li>
            <li>"<em>These positions with [Brand] don't come often, trust me...</em>"</li>
            <li>"<em>I called you first because your profile really stood out...</em>"</li>
          </ul>
        </div>
      </section>

      {/* Handling Objections */}
      <section className="content-card print-break">
        <h2 className="section-title flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-gold" />
          Common Objections & How to Handle Them
        </h2>
        <p className="text-muted-foreground mb-6">
          Objections mean they're interested! A flat "no" is a rejection. An objection? 
          That's your chance to close the deal.
        </p>
        <div className="space-y-6">
          {objections.map((item, index) => (
            <div key={index} className="border-b border-border pb-6 last:border-0 last:pb-0">
              <h3 className="font-semibold text-red-600 mb-3">
                Objection: "{item.objection}"
              </h3>
              <div className="bg-secondary rounded-lg p-4">
                <h4 className="font-semibold text-sm text-green-600 mb-2">Your Response:</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {item.response}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Principles */}
      <section className="content-card">
        <h2 className="section-title">Key Pitching Principles</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="text-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold">1</span>
            </div>
            <h3 className="font-semibold mb-1">Own the Conversation</h3>
            <p className="text-xs text-muted-foreground">
              You're the expert. Lead the call, don't let them control it
            </p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold">2</span>
            </div>
            <h3 className="font-semibold mb-1">Sell the Dream</h3>
            <p className="text-xs text-muted-foreground">
              Don't just list responsibilities - paint the picture of their new life
            </p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold">3</span>
            </div>
            <h3 className="font-semibold mb-1">Close Every Call</h3>
            <p className="text-xs text-muted-foreground">
              Never end without next steps - resume, interview, callback
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" asChild>
          <Link to="/call-process">← Call Process</Link>
        </Button>
        <Button asChild className="gap-2">
          <Link to="/salary-negotiation">
            Next: Salary & Negotiation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
