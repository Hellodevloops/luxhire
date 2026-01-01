import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { IndianRupee, ArrowRight, TrendingUp, Info } from "lucide-react";

const salaryBenchmarks = [
  {
    role: "Sales Associate / Client Advisor",
    experience: "0-2 years",
    range: "₹2.5 - 4.5 LPA",
    notes: "Entry level, heavy focus on training",
  },
  {
    role: "Senior Sales Associate",
    experience: "2-5 years",
    range: "₹4 - 7 LPA",
    notes: "Some luxury experience preferred",
  },
  {
    role: "Team Lead / Supervisor",
    experience: "4-7 years",
    range: "₹6 - 10 LPA",
    notes: "Team management experience required",
  },
  {
    role: "Assistant Store Manager",
    experience: "5-8 years",
    range: "₹8 - 14 LPA",
    notes: "P&L responsibility, staff management",
  },
  {
    role: "Store Manager",
    experience: "7-12 years",
    range: "₹12 - 25 LPA",
    notes: "Full store accountability",
  },
  {
    role: "Area / Regional Manager",
    experience: "10+ years",
    range: "₹20 - 40 LPA",
    notes: "Multi-store management",
  },
];

const negotiationTechniques = [
  {
    title: "Start High (Anchoring)",
    description: "Always lead with the top of the range. Sets expectations right.",
    example: "This role goes up to ₹7 LPA for the right person. Based on what you've shared, I'd say you're looking at ₹5.5-6.5 range.",
  },
  {
    title: "Stack the Value",
    description: "When salary is tight, pile on everything else to make it look bigger.",
    example: "So it's ₹5 LPA base, but add incentives, that's another 60-80K. Then 30% brand discount - that's worth 50K+. Plus international training. Total value? Easily ₹7L+.",
  },
  {
    title: "The Career Investment Play",
    description: "Lower salary now = bigger returns later. Sell the long game.",
    example: "Look, the starting is ₹4.5 LPA. But having Louis Vuitton on your resume? In 2 years, you're looking at ₹8-10 LPA offers. This is an investment, not a step back.",
  },
  {
    title: "The Reality Check",
    description: "For candidates with sky-high expectations, ground them with market data.",
    example: "Honestly bro, for your experience level, the market is paying ₹5-6 LPA. This offer at ₹6 LPA is actually solid. I've placed people at this level and they're happy.",
  },
];

export default function SalaryNegotiation() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <IndianRupee className="h-4 w-4" />
          <span>Module 5</span>
        </div>
        <h1 className="module-title">Salary Negotiation & Closing</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Money talk makes or breaks deals. Be confident, know your numbers, 
          and always close for the next step. No wishy-washy endings.
        </p>
      </div>

      {/* Salary Benchmarks */}
      <section className="content-card">
        <h2 className="section-title flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-gold" />
          Luxury Industry Salary Benchmarks (India)
        </h2>
        <p className="text-muted-foreground mb-6">
          These are indicative ranges for front-end retail roles. Actual salaries vary 
          by brand tier, city, and specific company policies.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold">Role</th>
                <th className="text-left py-3 px-2 font-semibold">Experience</th>
                <th className="text-left py-3 px-2 font-semibold">Salary Range</th>
                <th className="text-left py-3 px-2 font-semibold hidden md:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody>
              {salaryBenchmarks.map((item, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3 px-2 font-medium">{item.role}</td>
                  <td className="py-3 px-2 text-muted-foreground">{item.experience}</td>
                  <td className="py-3 px-2 text-gold font-semibold">{item.range}</td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="highlight-box mt-6 flex gap-3">
          <Info className="h-5 w-5 text-gold shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong>Note:</strong> Incentives can add 15-30% to base salary. Premium brands 
            (Hermès, Louis Vuitton, Rolex) typically pay at the higher end. Metro cities 
            like Mumbai and Delhi offer 10-20% premium over other cities.
          </p>
        </div>
      </section>

      {/* How to Discuss Salary */}
      <section className="content-card">
        <h2 className="section-title">How to Talk Money Like a Pro</h2>
        <div className="space-y-6 mt-6">
          <div className="flex gap-4">
            <span className="step-number">1</span>
            <div>
              <h3 className="font-semibold">Get Their Number First</h3>
              <p className="text-sm text-muted-foreground mt-1">
                "So tell me, what are you making right now and what's the number that would make you move?"
              </p>
              <p className="text-xs text-muted-foreground mt-2 italic">
                Always know their expectation before revealing your cards.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="step-number">2</span>
            <div>
              <h3 className="font-semibold">Sell the Full Package</h3>
              <p className="text-sm text-muted-foreground mt-1">
                "Look, the base is ₹X, but with incentives people are easily making ₹Y. Plus the brand discount alone saves you 50K a year if you're into luxury stuff!"
              </p>
              <p className="text-xs text-muted-foreground mt-2 italic">
                Never just say the base - stack everything together.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="step-number">3</span>
            <div>
              <h3 className="font-semibold">Handle Pushback Head-On</h3>
              <p className="text-sm text-muted-foreground mt-1">
                "I get it, the base looks lower. But here's the thing - top performers are clearing ₹X with incentives. And honestly, 2 years at [Brand]? You'll be commanding ₹10+ LPA easy."
              </p>
              <p className="text-xs text-muted-foreground mt-2 italic">
                Don't get defensive. Flip it into a value conversation.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="step-number">4</span>
            <div>
              <h3 className="font-semibold">Know Your Limits</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Know beforehand: Is there room? What's the max? Can you offer a joining bonus? Don't promise what you can't deliver.
              </p>
              <p className="text-xs text-muted-foreground mt-2 italic">
                If unsure, say "Let me check with the client and get back to you today."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Negotiation Techniques */}
      <section className="content-card print-break">
        <h2 className="section-title">Negotiation Techniques</h2>
        <div className="space-y-6 mt-6">
          {negotiationTechniques.map((technique, index) => (
            <div key={index} className="border-b border-border pb-6 last:border-0 last:pb-0">
              <h3 className="font-semibold font-display">{technique.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{technique.description}</p>
              <div className="bg-secondary rounded-lg p-3 mt-3">
                <p className="text-sm text-muted-foreground italic">
                  "{technique.example}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* When to Be Flexible vs Firm */}
      <section className="content-card">
        <h2 className="section-title">When to Be Flexible vs. Firm</h2>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="font-semibold text-green-600 mb-3">Be Flexible When:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Candidate has exceptional experience that exceeds requirements</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>They have competing offers from similar brands</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Client has indicated budget flexibility for the right candidate</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>The role has been open for a long time</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-red-600 mb-3">Be Firm When:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>The offer is already at market rate or above</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Candidate's expectations are unrealistic for their experience</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Client has clearly stated no negotiation possible</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>You have other qualified candidates who've accepted similar offers</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Closing for Interview */}
      <section className="content-card">
        <h2 className="section-title">Closing for Interview - Lock It Down</h2>
        <p className="text-muted-foreground mb-6">
          Never end a salary conversation without a clear next step. Always close.
        </p>
        <div className="bg-secondary rounded-lg p-5">
          <h3 className="font-semibold text-sm mb-3">Closing Script</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            "Alright, so the package works for you - that's great! 
            <br /><br />
            Here's what happens now:
            <br />
            → I'm putting your profile forward TODAY
            <br />
            → Interview will likely be this week or next
            <br />
            → It'll be at their [location] store
            <br /><br />
            Quick thing - what's your notice period? And when are you free for interviews?
            <br /><br />
            Cool. Send me your updated resume by tonight so I can submit first thing tomorrow.
            <br /><br />
            I'm excited about this one for you, bro. Let's make it happen!"
          </p>
        </div>
      </section>

      {/* Red Flags */}
      <section className="content-card">
        <h2 className="section-title">Red Flags During Salary Discussions</h2>
        <div className="space-y-3 mt-4">
          <div className="highlight-box border-l-red-500">
            <h3 className="font-semibold text-sm">Unrealistic Expectations</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Candidate expects 100%+ hike without exceptional justification
            </p>
          </div>
          <div className="highlight-box border-l-red-500">
            <h3 className="font-semibold text-sm">Only Money-Focused</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Shows no interest in brand, role, or growth - only salary
            </p>
          </div>
          <div className="highlight-box border-l-red-500">
            <h3 className="font-semibold text-sm">Constant Renegotiation</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Keeps changing expectations even after agreement
            </p>
          </div>
          <div className="highlight-box border-l-red-500">
            <h3 className="font-semibold text-sm">Multiple Counter-offers</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Uses your offer to negotiate with current employer repeatedly
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" asChild>
          <Link to="/job-pitching">← Job Pitching</Link>
        </Button>
        <Button asChild className="gap-2">
          <Link to="/communication">
            Next: Communication Standards
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
