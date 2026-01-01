import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, ArrowRight, Mail, Phone, MessageCircle } from "lucide-react";

const emailTemplates = [
  {
    title: "Initial Outreach Email",
    subject: "Quick Question About Your Career | [Brand Name]",
    body: `Hey [Candidate Name]!

Hope you're doing great! I'm [Your Name] from LuxeHire - we work exclusively with luxury brands across India.

Saw your profile and honestly, you've got exactly the kind of background that [Brand Name] is looking for. They're expanding their team at [Location] and need someone who actually gets the luxury game.

Here's what's on the table:
• Solid money - [Salary Range] + great incentives
• World-class training (these brands invest in their people)
• Real career growth - this isn't a dead-end gig
• You'll be working with clients who actually appreciate quality

Look, I know you're probably not actively looking - but the best opportunities always come when you're not.

Let's chat for 10 mins? I'll give you the full picture and you can decide if it's worth exploring.

Hit me up at [Your Phone Number] or just reply here.

Talk soon!
[Your Name]
LuxeHire`,
  },
  {
    title: "Follow-up After Call",
    subject: "Here's Everything We Discussed | [Brand Name]",
    body: `Hey [Candidate Name]!

Great chat today! I can tell you've got the right mindset for this.

Quick recap of the [Brand Name] opportunity:
• Role: [Role Title]
• Location: [Location]
• Package: [Salary Range] (plus the perks we discussed)
• The big wins: [List 2-3 key benefits]

What I need from you:
1. Send me your updated resume - even if it's rough, I'll help you polish it
2. We'll do a quick prep call before the interview
3. They want to move fast - interview likely within [timeframe]

This is moving quick, so get back to me ASAP and let's lock this in.

Cheers,
[Your Name]
LuxeHire`,
  },
  {
    title: "Interview Confirmation",
    subject: "You're In! [Brand Name] Interview Locked | [Date]",
    body: `Hey [Candidate Name]!

Boom! You're in. [Brand Name] wants to meet you.

Here are the details (screenshot this):
• Date: [Date]
• Time: [Time]
• Where: [Full Address]
• Ask for: [Interviewer Name/HR Contact]
• Format: [In-person/Virtual]

Quick game plan:
• Get there 10-15 mins early (first impressions matter)
• Carry 2 copies of your resume
• Dress sharp - think luxury, look luxury
• Bring any certificates you've got

How to crush it:
• Know [Brand Name] inside out - their story, their products, recent news
• Have 2-3 solid examples ready of times you delivered for customers
• Be confident about why YOU belong in luxury

I'll call you [day before] to make sure you're 100% ready. You've got this!

Let's go get it 💪

[Your Name]
LuxeHire`,
  },
  {
    title: "Candidate Rejection (Keep Them Warm)",
    subject: "Quick Update + What's Next | [Brand Name]",
    body: `Hey [Candidate Name],

Thanks for putting in the effort on the [Brand Name] opportunity - I know you gave it your best.

Real talk: they went with someone else this time. It happens - luxury brands can be super specific about what they're looking for, and sometimes it comes down to tiny details that have nothing to do with your talent.

Here's the thing though - I liked working with you. Your attitude is right, and that matters more than you think.

I'm keeping you on my priority list. When the right one comes up (and it will), you'll be the first call I make.

In the meantime, keep grinding. This industry rewards persistence.

Stay in touch!
[Your Name]
LuxeHire

P.S. If you know anyone else who might be a fit for luxury roles, send them my way. Good people know good people.`,
  },
];

export default function Communication() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <MessageSquare className="h-4 w-4" />
          <span>Module 6</span>
        </div>
        <h1 className="module-title">Communication That Converts</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Forget corporate scripts - you're talking to real people about life-changing opportunities. 
          Be confident, be real, be someone they actually want to talk to. Here's how winners communicate.
        </p>
      </div>

      {/* Communication Style */}
      <section className="content-card">
        <h2 className="section-title">Talk Like a Friend, Close Like a Pro</h2>
        <p className="text-muted-foreground mb-6">
          You're not a customer service rep reading from a script. You're their friend who happens 
          to know about an amazing opportunity. Sound like someone they'd want to grab coffee with.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-xs">✓</span>
              Say This (Confident & Casual)
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>"Hey Rahul! How's it going, man?"</li>
              <li>"Bro, I've got something that's going to blow your mind"</li>
              <li>"Look, I'll be real with you..."</li>
              <li>"This is the kind of opportunity people wait years for"</li>
              <li>"Let's lock this in - when can you interview?"</li>
              <li>"Trust me, you don't want to miss this one"</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-xs">✗</span>
              Never Say This (CSR Vibes)
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>"Is this a good time to speak?"</li>
              <li>"Am I speaking with Mr. Rahul?"</li>
              <li>"I'm calling from a recruitment company"</li>
              <li>"May I have a few minutes of your time?"</li>
              <li>"Please think about it and let me know"</li>
              <li>"If you're interested, you can call us back"</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Phone Game */}
      <section className="content-card">
        <h2 className="section-title flex items-center gap-2">
          <Phone className="h-5 w-5 text-gold" />
          Phone Game Essentials
        </h2>
        <div className="space-y-4 mt-6">
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Before You Dial</h3>
            <ul className="text-xs text-muted-foreground mt-2 space-y-1">
              <li>• Know their profile - don't go in blind</li>
              <li>• Have your pitch ready - know exactly what you're selling</li>
              <li>• Get in the zone - energy is everything</li>
              <li>• Notes ready to capture key intel</li>
            </ul>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">On the Call - Own It</h3>
            <ul className="text-xs text-muted-foreground mt-2 space-y-1">
              <li>• Speak with energy - sound excited about what you're offering</li>
              <li>• Smile while you talk - they can hear it</li>
              <li>• Use their name - makes it personal</li>
              <li>• Listen for buying signals - jump on them</li>
              <li>• Always close for the next step</li>
            </ul>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">After the Call - Speed Wins</h3>
            <ul className="text-xs text-muted-foreground mt-2 space-y-1">
              <li>• Log it immediately - memory fades fast</li>
              <li>• WhatsApp/email within 30 mins - strike while hot</li>
              <li>• Set your next action - never leave it hanging</li>
              <li>• Update status - stay organized to stay winning</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Email Templates */}
      <section className="content-card print-break">
        <h2 className="section-title flex items-center gap-2">
          <Mail className="h-5 w-5 text-gold" />
          Email Templates
        </h2>
        <p className="text-muted-foreground mb-6">
          Use these templates as a starting point and personalize them for each candidate.
        </p>
        <div className="space-y-6">
          {emailTemplates.map((template, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden">
              <div className="bg-secondary px-4 py-3 border-b border-border">
                <h3 className="font-semibold text-sm">{template.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Subject: {template.subject}
                </p>
              </div>
              <div className="p-4 bg-card">
                <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-body leading-relaxed">
                  {template.body}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp Game */}
      <section className="content-card">
        <h2 className="section-title flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-gold" />
          WhatsApp - Your Secret Weapon
        </h2>
        <p className="text-muted-foreground mb-6">
          WhatsApp is where deals happen in India. Be quick, be casual, but be smart.
          This is where you build the relationship.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">Winners Do This</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Reply fast - speed shows you're on it</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Keep it short and punchy - no essays</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Voice notes are gold for building rapport</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Professional DP - you represent luxury</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                <span>Always end with a clear next step</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Losers Do This</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Spam them with "???" when they don't reply</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Text at 11 PM (desperate vibes)</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Write like a robot: "Dear Sir/Madam"</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Send JDs as screenshots (looks amateur)</span>
              </li>
              <li className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span>Leave them hanging with no clear action</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="bg-secondary rounded-lg p-4 mt-6">
          <h3 className="font-semibold text-sm mb-2">Killer First WhatsApp Message</h3>
          <p className="text-sm text-muted-foreground italic">
            "Hey [Name]! 👋 Just tried calling - got something exciting from [Brand Name]. 
            When's a good time for a quick chat? This one's worth 10 mins of your time, trust me!"
          </p>
        </div>
      </section>

      {/* Building Your Network */}
      <section className="content-card">
        <h2 className="section-title">Play the Long Game</h2>
        <p className="text-muted-foreground mb-6">
          Every candidate is a potential placement OR a referral source. 
          Treat everyone well - your reputation is your real asset in this game.
        </p>
        <div className="space-y-4">
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Stay in Touch (Even When There's No Deal)</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Drop a message every few months: "Hey, how's the new role going?" 
              Today's "not interested" is next quarter's placement.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Be the Industry Insider</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Share salary insights, market trends, or career tips. When they think "luxury careers," 
              you should be the first person who comes to mind.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Remember the Small Stuff</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Birthday message, congrats on their work anniversary, checking in after they start a new role. 
              These little things separate winners from average recruiters.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Always Ask for Referrals</h3>
            <p className="text-xs text-muted-foreground mt-1">
              After every placement: "Hey, you know anyone else who'd be good for this kind of role?" 
              Referrals convert 3x better than cold calls. This is how you build a pipeline.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" asChild>
          <Link to="/salary-negotiation">← Salary Negotiation</Link>
        </Button>
        <Button asChild className="gap-2">
          <Link to="/brand-directory">
            Next: Brand Directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
