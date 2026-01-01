import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, CheckCircle, XCircle } from "lucide-react";

const callSteps = [
  {
    step: 1,
    title: "Introduction",
    subtitle: "First 15 seconds - Make it count",
    description: "Your opening sets the tone. Be friendly, confident, and sound like someone they'd want to talk to - not a customer service executive. You're calling as a friend with an exciting opportunity.",
    script: `"Hey Rahul! How are you, man? 

This is [Your Name] from LuxeHire. 

Listen, I came across your profile and I have something really exciting to share with you - got 2 minutes?"`,
    dos: [
      "Sound confident and friendly like a friend",
      "Use their first name casually",
      "Jump straight into the conversation",
      "Be energetic and enthusiastic",
      "Assume they have time (they'll tell you if they don't)",
    ],
    donts: [
      "Ask 'Am I speaking with XYZ?' - sounds like a CSR",
      "Ask 'Is this a good time?' - 90% will say no",
      "Say 'Sorry to disturb you'",
      "Sound like a customer service executive",
      "Be overly formal or scripted",
    ],
  },
  {
    step: 2,
    title: "Short Story",
    subtitle: "Build rapport and context (30-45 seconds)",
    description: "Briefly explain who you are and why you're reaching out. Create connection and credibility.",
    script: `"LuxeHire is a specialized recruitment firm that works exclusively with luxury brands - we're talking about names like [mention 2-3 relevant brands]. 

We've been helping professionals like yourself find rewarding careers with some of the most prestigious brands in the country.

I noticed from your profile that you have experience in [their industry/retail]. Many of our successful placements have similar backgrounds, which is why I wanted to connect with you."`,
    dos: [
      "Mention well-known luxury brands",
      "Reference something specific from their profile",
      "Establish your expertise quickly",
      "Make them feel valued",
    ],
    donts: [
      "Give a long company history",
      "Sound like you're reading from a script",
      "Be generic - personalize!",
      "Oversell or use pressure tactics",
    ],
  },
  {
    step: 3,
    title: "Purpose of Call",
    subtitle: "Clear value proposition (30 seconds)",
    description: "State clearly why you're calling and what you're offering. Be specific about the opportunity.",
    script: `"The reason for my call today is that we have an excellent position open with [Brand Name] for a [Role Title] at their [Location] boutique.

Given your background in [their experience], I believe this could be a great fit for your career growth.

Would you be open to hearing more about this opportunity?"`,
    dos: [
      "Be specific about the role and brand",
      "Connect their experience to the opportunity",
      "Ask for permission to continue",
      "Create genuine interest",
    ],
    donts: [
      "Be vague about the opportunity",
      "Push if they say no",
      "Forget to mention the brand name",
      "Sound desperate",
    ],
  },
  {
    step: 4,
    title: "Presentation / Pitch",
    subtitle: "Sell the opportunity (2-3 minutes)",
    description: "Present the job opportunity in a compelling way, highlighting what makes it special.",
    script: `"Let me share what makes this opportunity exciting:

[Brand Name] is [brief brand description - heritage, values, market position].

The role involves:
- [Key responsibility 1]
- [Key responsibility 2]
- Working with high-end clientele in a premium boutique environment

What I find particularly interesting for someone with your background is [specific connection to their experience].

The package includes [salary range], plus [key benefits like training, growth potential, brand perks].

What aspects of this opportunity interest you most?"`,
    dos: [
      "Highlight brand prestige and heritage",
      "Mention growth opportunities",
      "Include salary range upfront",
      "Ask engaging questions",
    ],
    donts: [
      "Give an information dump",
      "Skip the salary discussion",
      "Ignore their questions",
      "Make promises you can't keep",
    ],
  },
  {
    step: 5,
    title: "Close",
    subtitle: "Secure next steps (1-2 minutes)",
    description: "Close the call by confirming interest, scheduling next steps, and requesting their resume.",
    script: `"Based on our conversation, I think you'd be a great fit for this role. 

Here's what I'd like to do next:
1. I'll need your updated resume to present to the client
2. We can schedule a brief call to discuss your background in more detail
3. If the client is interested, we'll arrange an interview

Can you share your resume with me today? What's the best email to send the job details to?

[If they agree]
Excellent! I'll send you the complete job description within the hour. Let's schedule our detailed discussion for [suggest specific time]. Does [day/time] work for you?

Thank you for your time, [Name]. I'm excited about this opportunity for you. You'll hear from me shortly."`,
    dos: [
      "Summarize clear next steps",
      "Get their resume",
      "Schedule a follow-up",
      "End on a positive note",
    ],
    donts: [
      "Leave the call without next steps",
      "Forget to ask for their resume",
      "Be pushy if they need time",
      "End abruptly",
    ],
  },
];

export default function CallProcess() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <Phone className="h-4 w-4" />
          <span>Module 3</span>
        </div>
        <h1 className="module-title">The 5-Step Call Process</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Master these five steps to conduct confident, sales-focused calls. 
          You're not a customer service executive - you're a friend calling with an exciting opportunity.
        </p>
      </div>

      {/* Overview */}
      <section className="content-card">
        <h2 className="section-title">Call Structure Overview</h2>
        <div className="flex flex-wrap gap-2 mt-4">
          {callSteps.map((step) => (
            <div key={step.step} className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gold text-accent-foreground flex items-center justify-center text-sm font-semibold">
                {step.step}
              </span>
              <span className="text-sm font-medium">{step.title}</span>
              {step.step < 5 && <span className="text-muted-foreground mx-2">→</span>}
            </div>
          ))}
        </div>
        <div className="highlight-box mt-6">
          <p className="text-sm text-muted-foreground">
            <strong>Average call duration:</strong> 5-7 minutes for initial contact. 
            Focus on quality over quantity - a well-conducted call is more valuable 
            than rushing through many.
          </p>
        </div>
      </section>

      {/* Each Step */}
      {callSteps.map((step) => (
        <section key={step.step} className="content-card print-break">
          <div className="flex items-start gap-4 mb-6">
            <span className="step-number text-xl">{step.step}</span>
            <div>
              <h2 className="section-title mb-1">{step.title}</h2>
              <p className="text-sm text-gold font-medium">{step.subtitle}</p>
            </div>
          </div>
          
          <p className="text-muted-foreground mb-6">{step.description}</p>

          {/* Script */}
          <div className="bg-secondary rounded-lg p-5 mb-6">
            <h3 className="font-semibold text-sm mb-3 text-foreground">Sample Script</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
              {step.script}
            </p>
          </div>

          {/* Do's and Don'ts */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-sm flex items-center gap-2 text-green-600">
                <CheckCircle className="h-4 w-4" />
                Do's
              </h3>
              <ul className="space-y-1">
                {step.dos.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-sm flex items-center gap-2 text-red-600">
                <XCircle className="h-4 w-4" />
                Don'ts
              </h3>
              <ul className="space-y-1">
                {step.donts.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* Pro Tips */}
      <section className="content-card">
        <h2 className="section-title">Pro Tips for Effective Calls</h2>
        <div className="space-y-3 mt-4">
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Be Their Friend, Not a Salesperson</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Talk like you're calling a buddy with exciting news. "Hey man, listen to this!" energy.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Never Ask Permission to Talk</h3>
            <p className="text-xs text-muted-foreground mt-1">
              If someone's busy, they'll tell you. Asking "Is this a good time?" invites rejection. Just roll into the conversation.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Own the Call with Confidence</h3>
            <p className="text-xs text-muted-foreground mt-1">
              You're offering them an amazing opportunity. Act like it. Stand up, smile, project energy.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Create Urgency Naturally</h3>
            <p className="text-xs text-muted-foreground mt-1">
              "Bro, this role won't last long" or "They're interviewing fast" - make them feel they might miss out.
            </p>
          </div>
          <div className="highlight-box">
            <h3 className="font-semibold text-sm">Take Notes During the Call</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Document key points about their experience, expectations, and concerns for follow-up.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" asChild>
          <Link to="/luxury-industry">← Luxury Industry</Link>
        </Button>
        <Button asChild className="gap-2">
          <Link to="/job-pitching">
            Next: Job Pitching Mastery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
