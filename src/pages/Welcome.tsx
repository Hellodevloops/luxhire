import { Target, Users, TrendingUp, Rocket, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import luxehireLogo from "@/assets/luxehire-logo.png";

export default function Welcome() {
  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="flex justify-center mb-6">
          <img src={luxehireLogo} alt="LuxeHire" className="h-40 w-auto" />
        </div>
        <h1 className="module-title text-4xl md:text-5xl">
          Welcome to LuxeHire
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          You're about to become a luxury recruitment machine. This kit has everything 
          you need to close deals, build relationships, and absolutely crush it in this industry.
        </p>
        <p className="text-gold font-semibold">Let's get you making money. 💰</p>
      </div>

      {/* About LuxeHire */}
      <section className="content-card">
        <h2 className="section-title">Who We Are</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          LuxeHire is THE luxury recruitment firm in India. While others dabble in 
          luxury, we ONLY do luxury - fashion, jewelry, watches, beauty, hospitality. 
          The biggest names in the world trust us to find their people.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Our founders have a combined 6+ years of experience in the luxury industry, 
          working directly with top-tier brands. We know what they want, we know how 
          they think, and now you're going to learn it too.
        </p>
      </section>

      {/* Why We Win */}
      <section className="content-card">
        <h2 className="section-title">Why LuxeHire Recruiters Win</h2>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="flex gap-4">
            <div className="shrink-0">
              <Zap className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-semibold mb-2 font-display">We're Not Average</h3>
              <p className="text-sm text-muted-foreground">
                While other recruiters read scripts, we have real conversations. 
                Candidates actually WANT to talk to us because we're their friends, not salespeople.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="shrink-0">
              <Users className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-semibold mb-2 font-display">Relationships = Money</h3>
              <p className="text-sm text-muted-foreground">
                We don't just place people and disappear. We build networks. 
                One candidate today = 5 referrals tomorrow. That's how winners think.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="shrink-0">
              <Target className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-semibold mb-2 font-display">Industry Insiders</h3>
              <p className="text-sm text-muted-foreground">
                We speak luxury fluently. We know the brands, the culture, the gossip. 
                When you talk to a candidate, you sound like you've worked in the industry.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="shrink-0">
              <Rocket className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-semibold mb-2 font-display">We Sell Dreams, Not Jobs</h3>
              <p className="text-sm text-muted-foreground">
                Anyone can say "there's a job opening." We paint pictures of career 
                transformations, lifestyle upgrades, and life-changing opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The LuxeHire Way */}
      <section className="content-card">
        <h2 className="section-title">The LuxeHire Mindset</h2>
        <div className="space-y-4 mt-4">
          <div className="highlight-box">
            <h3 className="font-semibold text-foreground">Be Confident, Not Cocky</h3>
            <p className="text-sm text-muted-foreground mt-1">
              You're calling with life-changing opportunities. Act like it. 
              No begging, no apologizing - you're doing them a favor.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-foreground">Straight Up Honesty</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Don't oversell, don't lie. If a role isn't right, say so. 
              Candidates remember honesty - and they send referrals.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-foreground">Their Success = Your Success</h3>
            <p className="text-sm text-muted-foreground mt-1">
              When they get the job and crush it, they'll remember who made it happen. 
              That's how you build a reputation that prints money.
            </p>
          </div>
        </div>
      </section>

      {/* What Winning Looks Like */}
      <section className="content-card">
        <h2 className="section-title">What Winning Looks Like Here</h2>
        <p className="text-muted-foreground mb-4">
          This is what top performers at LuxeHire do. Follow this playbook and you'll be unstoppable:
        </p>
        <ul className="space-y-3 mt-4">
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">Build a killer pipeline</strong> - candidates who pick up when you call because they trust you
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">Crush your targets</strong> - consistently, month after month, no excuses
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">Become THE expert</strong> - own a segment so deeply that people come to YOU for advice
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">Get referrals on autopilot</strong> - when candidates start sending you their friends unprompted
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-sm font-bold shrink-0">5</span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">Become the go-to person</strong> - the recruiter everyone in luxury retail knows and respects
            </span>
          </li>
        </ul>
      </section>

      {/* Navigation to Next */}
      <div className="flex justify-center pt-6">
        <Button asChild size="lg" className="gap-2">
          <Link to="/luxury-industry">
            Let's Go - Learn the Industry
            <Rocket className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
