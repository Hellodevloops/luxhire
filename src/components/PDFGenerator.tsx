import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import html2pdf from "html2pdf.js";
import luxehireLogo from "@/assets/luxehire-logo.png";

interface PDFGeneratorProps {
  variant?: "outline" | "default";
  size?: "sm" | "default" | "lg";
  showText?: boolean;
}

// Static content for PDF generation to ensure reliable rendering
const pdfContent = {
  welcome: {
    title: "Welcome to LuxeHire",
    sections: [
      {
        heading: "Who We Are",
        content: `LuxeHire is THE luxury recruitment firm in India. While others dabble in luxury, we ONLY do luxury - fashion, jewelry, watches, beauty, hospitality. The biggest names in the world trust us to find their people.

Our founders have a combined 6+ years of experience in the luxury industry, working directly with top-tier brands. We know what they want, we know how they think, and now you're going to learn it too.`
      },
      {
        heading: "Why LuxeHire Recruiters Win",
        content: `• We're Not Average - While other recruiters read scripts, we have real conversations. Candidates actually WANT to talk to us because we're their friends, not salespeople.

• Relationships = Money - We don't just place people and disappear. We build networks. One candidate today = 5 referrals tomorrow.

• Industry Insiders - We speak luxury fluently. We know the brands, the culture, the gossip.

• We Sell Dreams, Not Jobs - Anyone can say "there's a job opening." We paint pictures of career transformations.`
      },
      {
        heading: "The LuxeHire Mindset",
        content: `• Be Confident, Not Cocky - You're calling with life-changing opportunities. Act like it. No begging, no apologizing.

• Straight Up Honesty - Don't oversell, don't lie. Candidates remember honesty - and they send referrals.

• Their Success = Your Success - When they get the job and crush it, they'll remember who made it happen.`
      }
    ]
  },
  luxury: {
    title: "Know the Game You're Playing",
    sections: [
      {
        heading: "Why Luxury is THE Place to Be Right Now",
        content: `India's luxury market is worth $8-10 billion and growing 10-15% every year. More millionaires are being minted daily, and they all want luxury stuff.

Why This Industry is Exploding:
• HNIs and Ultra HNIs are multiplying - more rich people = more luxury demand
• Young professionals (25-40) are spending big on brands that matter
• Every mall wants luxury brands - Tier 2 cities are joining the party
• People don't just buy products anymore - they buy experiences and stories
• Instagram and influencers are making everyone want luxury lifestyle`
      },
      {
        heading: "Your Hunting Grounds - Know the Segments",
        content: `Fashion & Apparel: Louis Vuitton, Gucci, Dior, Prada, Burberry, Hermès, Valentino, Golden Goose, Balenciaga
Pitch: "Work with clothes that make people feel like royalty"

Watches & Jewelry: Rolex, Omega, Cartier, Tiffany & Co., Chopard, TAG Heuer
Pitch: "Sell pieces that become family heirlooms"

Beauty & Cosmetics: Estée Lauder, La Mer, Chanel Beauty, Tom Ford Beauty, Charlotte Tilbury
Pitch: "Help people look and feel like celebrities"

Luxury Hospitality: Taj Hotels, Oberoi Group, Four Seasons, Ritz-Carlton, St. Regis
Pitch: "Create unforgettable experiences for the elite"

Designer & Couture: Sabyasachi, Manish Malhotra, Abu Jani Sandeep Khosla, Tarun Tahiliani, Anita Dongre
Pitch: "Be part of India's biggest celebrations and most special moments"

Luxury Retail: Galleries Lafayette, DLF Emporio, Palladium, The Chanakya
Pitch: "Work in spaces where every brand is a legend"`
      },
      {
        heading: "Where the Money Is",
        content: `Primary Markets: Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad

Hot Tip: Chandigarh, Jaipur, Lucknow are the next frontier!`
      }
    ]
  },
  callProcess: {
    title: "The 5-Step Call Process",
    sections: [
      {
        heading: "Step 1: The First 15 Seconds (Make or Break)",
        content: `What to Do:
• Warm, confident intro - sound like a friend, not a telemarketer
• Immediately establish you're from a specialized luxury recruitment firm
• Create curiosity - make them want to hear more

Example Script:
"Hey [Name]! How's it going? This is [Your Name] from LuxeHire - we specialize in luxury retail careers. Quick question - are you still at [Company]?"

Golden Rules:
• Never sound like you're reading from a script
• Smile while you talk - they can hear it
• If they're busy, schedule a callback - don't push`
      },
      {
        heading: "Step 2: Build Quick Rapport (30 Seconds)",
        content: `What to Do:
• Show you've done homework - mention something specific about their background
• Be genuinely interested, not fake-interested
• Find common ground fast

Example:
"I was looking at your profile - you've had quite a journey at [Brand]. How's the experience been?"

Pro Tips:
• People love talking about themselves - let them
• Pick up on energy cues - match their vibe
• If they're short, be short. If they're chatty, chat.`
      },
      {
        heading: "Step 3: The Pitch (2-3 Minutes Max)",
        content: `What to Do:
• Lead with the dream, not the details
• Paint a picture of their upgraded life
• Make it about THEM, not the job

The Formula:
"I've got something exciting - [Brand Name] is expanding, and they're looking for someone with exactly your background. This isn't just a job - it's [dream scenario]. The role is [position] and honestly, when I saw it, I immediately thought of you."

Key Elements to Mention:
• Brand prestige and what it means for their career
• Growth opportunity - real career paths
• Package (if impressive) - tease the numbers
• Why they specifically are a great fit`
      },
      {
        heading: "Step 4: Handle Objections Like a Boss",
        content: `Common Objections & Responses:

"I'm not looking right now"
→ "Totally get it - the best people never are. But quick question - if the perfect opportunity came along, would you at least want to know about it? Let me just share the details, no pressure."

"I'm happy where I am"
→ "That's great to hear - shows you're doing well. But tell me, in your current role, where do you see yourself in 3 years? [Listen] Interesting - this role actually offers exactly that kind of growth."

"Send me the JD, I'll look later"
→ "Happy to send it. But honestly, JDs never capture the real opportunity. Give me 2 minutes to paint the picture, and then you'll know if it's worth your time."

"The location doesn't work"
→ "I hear you. But let me ask - if this role could genuinely change your career trajectory, would location still be a dealbreaker?"`
      },
      {
        heading: "Step 5: Close Hard (Lock the Next Step)",
        content: `Never End Without:
• A confirmed next step (resume, call, interview)
• Their best contact details
• A timeline commitment

Closing Phrases:
• "Sounds like there's interest - can you send me your updated resume today? I want to present you before they see other profiles."
• "Let me set up a quick call with the hiring manager - does tomorrow work, or would you prefer the day after?"
• "I'm going to push your profile forward. What's the best number to reach you on?"

The Key: Create Urgency
• "They're moving fast on this"
• "I've got a few other candidates, but you're my top pick"
• "The role just opened - we should move quickly"`
      }
    ]
  },
  jobPitching: {
    title: "Job Pitching Mastery",
    sections: [
      {
        heading: "The Pitch Formula",
        content: `1. Start with the Dream - Not the job title, the life upgrade
2. Brand Story - What makes this brand special
3. Role Specifics - What they'll actually do
4. Growth Path - Where this leads
5. The Close - Why they should act now

Example Full Pitch:
"So here's what's got me excited - [Brand] is opening their flagship store in Mumbai, and they need someone to literally help build the team from scratch. You'd be coming in as [Role], but the guy running this told me directly that he wants someone who can grow into store leadership within 18-24 months. The brand? I mean, it's [Brand] - you know the prestige. And between us, the package they're offering is seriously competitive - we're talking [range] plus the benefits you'd expect from a global luxury house. I looked at your background, and honestly, you're exactly the kind of profile they described. What do you think?"`
      },
      {
        heading: "Pitch by Role Type",
        content: `Client Advisor / Sales Associate:
• Lead with customer interaction quality
• Mention clientele profile (HNIs, celebrities)
• Highlight training and brand immersion
• Talk about incentive structures

Store Manager:
• Leadership opportunity and team size
• P&L responsibility and business ownership
• Brand representation at senior level
• Career path to regional roles

Visual Merchandiser:
• Creative freedom and brand aesthetic
• Cross-store impact and visibility
• Collaboration with global teams
• Portfolio-building opportunity`
      },
      {
        heading: "Power Phrases That Close Deals",
        content: `Creating Desire:
• "This is the kind of role people wait years for"
• "You'd be representing a brand that's literally on everyone's wishlist"
• "The people you'll be serving? Think top industrialists, Bollywood A-list"

Urgency Phrases:
• "They're interviewing this week - I need to know now"
• "I've got two other strong candidates, but I wanted to give you first shot"
• "The hiring manager specifically asked about profiles like yours"

Overcoming Hesitation:
• "What would need to be true for you to say yes?"
• "If I could address that concern, would you be interested?"
• "What's really holding you back - let's talk through it"`
      }
    ]
  },
  salary: {
    title: "Salary Negotiation Mastery",
    sections: [
      {
        heading: "Getting the Real Numbers",
        content: `Always Ask:
• Current CTC (fixed + variable, actual take-home)
• Expected CTC (and why that number)
• Notice period (and can it be negotiated)
• Any pending increments or bonuses

How to Ask:
"Let's talk money so I can make sure we're all on the same page. What's your current CTC? And break it down for me - what's fixed, what's variable, what do you actually take home?"

Then: "And realistically, what are you looking to make in your next move? Help me understand how you got to that number."

Why This Matters:
• Prevents wasted effort on misaligned expectations
• Helps you negotiate effectively with clients
• Builds trust - you're being professional, not nosy`
      },
      {
        heading: "The Negotiation Playbook",
        content: `When Candidate Wants Too Much:
• "I hear you, but let me be real - that's above what this role pays. Here's what I can do - let me see if I can get them to stretch, but you might need to be flexible too."
• "The range is X-Y. Where in that range would make you happy?"

When Client Offers Low:
• "I've got a great candidate, but their expectation is X. Can we meet in the middle at Y?"
• "They're currently at X and have another offer at Y. To get them, you'll need to be competitive."

The Close:
• "If they match X, can I have your commitment that you'll accept?"
• "What's the minimum you'd say yes to? I need to know your real number."
• "I'm going to fight for you - but I need you to be honest with me about what works."`
      },
      {
        heading: "Common Salary Scenarios",
        content: `Scenario 1: Candidate expects 50% hike
Response: "I get the ambition. Let me ask - what would a 30% hike with a clear path to that 50% in 18 months look like to you? Because that's more realistic and I can probably make that happen."

Scenario 2: Client won't budge
Response: To candidate - "Look, they're firm. But here's what I know - people who join at this level typically see 25-30% in their first year if they perform. Is that path worth considering?"

Scenario 3: Candidate has multiple offers
Response: "Great, you're in demand - as you should be. Talk me through the other offers. Let me see if I can help you figure out the best long-term move, not just the highest number today."`
      }
    ]
  },
  communication: {
    title: "Communication Standards",
    sections: [
      {
        heading: "WhatsApp Templates",
        content: `First Contact:
"Hey [Name]! 👋 This is [Your Name] from LuxeHire. Just tried calling - got a quick minute to chat about something exciting? It's about [Brand/Role]. Let me know when works!"

Post-Call Follow-up:
"Great speaking with you [Name]! As discussed, here's what I need from you:
1. Updated resume 📄
2. Best time for next call
Looking forward to pushing this forward 🚀"

Interview Scheduled:
"Hi [Name]! 🎉 Your interview with [Brand] is confirmed:
📅 Date: [Date]
⏰ Time: [Time]
📍 Location: [Address/Video Link]
Dress code: Business formal. Let me know if you have any questions! You've got this 💪"`
      },
      {
        heading: "Email Templates",
        content: `Subject: Exciting Opportunity at [Brand] - [Role]

Hi [Name],

I hope this email finds you well. I'm reaching out because I came across your profile and was impressed by your experience in [relevant experience].

I'm working with [Brand] on an exciting [Role] position that I believe would be a great fit for your background. They're looking for someone who can [key requirement], and your experience with [specific skill] caught my attention.

Would you have 10 minutes for a quick call to discuss? I think you'd be really interested in what they're offering.

Looking forward to connecting.

Best regards,
[Your Name]
LuxeHire`
      },
      {
        heading: "Communication DOs and DON'Ts",
        content: `DO:
• Respond within 2 hours during working hours
• Keep messages professional but warm
• Proofread everything - no typos
• Follow up if no response in 24 hours
• Use their name - personalization matters

DON'T:
• Send generic copy-paste messages
• Be pushy or desperate-sounding
• Ghost candidates (ever)
• Share confidential information over text
• Use too many emojis in formal communications`
      }
    ]
  },
  brandDirectory: {
    title: "Brand Directory",
    sections: [
      {
        heading: "Fashion & Leather Goods",
        content: `Louis Vuitton - French fashion house, part of LVMH. Excellence-obsessed, structured training.
Roles: Client Advisor, Store Manager, Visual Merchandiser
Tip: "They'll train you like no one else - LV creates luxury professionals"

Gucci - Italian, bold, part of Kering. Creative, fashion-forward culture.
Roles: Sales Associate, Client Advisor, Clienteling Specialist
Tip: "If you want to work with people who actually GET fashion, this is it"

Hermès - French craftsmanship pinnacle. Artisanal focus, quietly exclusive.
Roles: Sales Associate, Store Manager
Tip: "This is the brand people ASPIRE to work for - true luxury elite"

Valentino - Italian haute couture, iconic red. Bold elegance.
Roles: Client Advisor, Sales Associate, Store Manager
Tip: "Work with a brand that defines red-carpet glamour"

Golden Goose - Italian luxury sneakers, rebellious edge.
Roles: Sales Associate, Client Advisor, Store Manager
Tip: "Where luxury meets streetwear - the coolest brand in the room"

Balenciaga - Avant-garde everything. Provocative, trendsetting.
Roles: Client Advisor, Visual Merchandiser, Store Manager
Tip: "The brand every fashion influencer talks about"`
      },
      {
        heading: "Watches & Jewelry",
        content: `Rolex - THE watch brand. Swiss precision. Status symbol worldwide.
Roles: Watch Specialist, Sales Advisor, Boutique Manager
Tip: "Rolex on your resume = instant credibility forever"

Cartier - French jewelry royalty. 'Jeweler of Kings.'
Roles: Sales Associate, Jewelry Specialist, Store Manager
Tip: "You'll be selling pieces that cost more than cars"

Tiffany & Co. - American icon. That blue box.
Roles: Sales Professional, Client Advisor
Tip: "You'll be part of people's biggest life moments"

Omega - Swiss precision, James Bond, moon landings.
Roles: Watch Advisor, Boutique Associate
Tip: "The watch that went to the moon - sells itself"`
      },
      {
        heading: "Designer & Couture",
        content: `Sabyasachi - India's most coveted bridal couture. Heritage meets modern luxury.
Roles: Client Advisor, Bridal Consultant, Store Manager, Personal Stylist
Tip: "Dress India's biggest celebrities and richest families - legacy moments"

Manish Malhotra - Bollywood's favorite designer. Glamour personified.
Roles: Sales Consultant, Client Advisor, Stylist
Tip: "You'll dress the stars - literally the who's who of Bollywood"

Abu Jani Sandeep Khosla - India's royal couturiers. The Ambanis' go-to designers.
Roles: Bridal Consultant, Client Relationship Manager, Store Manager
Tip: "Dress India's billionaire families - the absolute elite"

Tarun Tahiliani - India's modern couture pioneer. Concept saris.
Roles: Client Advisor, Bridal Stylist, Store Supervisor
Tip: "Work with India's most innovative luxury fashion house"

Anita Dongre - Sustainable luxury Indian wear. Royal weddings.
Roles: Sales Associate, Bridal Consultant, Store Manager
Tip: "The brand that dressed Kate Middleton - global recognition"`
      }
    ]
  },
  checklist: {
    title: "Your Daily Playbook",
    sections: [
      {
        heading: "Daily Non-Negotiables",
        content: `☐ Review pipeline - who's hot, who needs a push?
☐ Make 45-50 sourcing calls (no excuses, just dial)
☐ Follow up with pending candidates - chase that resume!
☐ Update tracker - messy data = missed placements
☐ Send WhatsApp/email follow-ups to today's calls
☐ Quick update to team lead - show you're crushing it`
      },
      {
        heading: "Weekly Power Moves",
        content: `☐ Sync with clients - what's actually hot right now?
☐ Add new profiles to database - grow your pipeline
☐ Chase candidates in interview process - keep momentum
☐ Check your numbers - calls → submissions → interviews
☐ Research brands, market news - stay ahead
☐ Team meeting - share wins, steal ideas from top performers`
      },
      {
        heading: "Know Your Numbers (KPIs)",
        content: `Sourcing Calls/Day: 45-50 (keep the pipeline flowing)
Submissions/Week: 10-15 (quality candidates sent to clients)
Interviews/Week: 5-8 (candidates actually meeting clients)
Offer Conversion: 60%+ (your closing rate)
Speed to Submit: 48 hrs (requirement to first submission)
Candidate Rating: 4.5+/5 (they should love working with you)`
      },
      {
        heading: "Call Flow Quick Reference",
        content: `1. Friendly intro (15 sec) - "Hey [Name]! How are you?"
2. Quick hook (30 sec) - Why you're calling
3. The pitch (2-3 min) - Sell the dream
4. Handle objections - Don't let them escape
5. Close hard - Lock next step

Power Phrases:
• "Hey [Name]! How's it going, man?"
• "I've got something exciting for you..."
• "This isn't just a job, it's a career upgrade"
• "They're moving fast on this one"
• "What's your number? Let's make this work"`
      }
    ]
  }
};

export function PDFGenerator({ variant = "outline", size = "sm", showText = true }: PDFGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);

    // Create the main container
    const container = document.createElement("div");
    container.style.fontFamily = "'Inter', 'Segoe UI', Arial, sans-serif";
    container.style.background = "white";
    container.style.color = "#1a1a1a";
    container.style.lineHeight = "1.6";
    container.style.fontSize = "11pt";

    // Helper function to create styled elements
    const createSection = (heading: string, content: string) => {
      return `
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 16pt; color: #1a1a1a; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #c9a962;">${heading}</h3>
          <div style="color: #333; white-space: pre-line;">${content}</div>
        </div>
      `;
    };

    // Cover Page
    const coverPage = `
      <div style="page-break-after: always; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; text-align: center; padding: 60px 40px;">
        <img src="${luxehireLogo}" alt="LuxeHire Logo" style="width: 180px; margin-bottom: 60px;" crossorigin="anonymous" />
        <h1 style="font-size: 48pt; margin-bottom: 20px; color: #1a1a1a; font-weight: 700;">LuxeHire</h1>
        <h2 style="font-size: 28pt; margin-bottom: 50px; color: #333; font-weight: 400;">Induction Kit</h2>
        <p style="font-size: 14pt; color: #666; max-width: 400px; margin-bottom: 80px;">The Complete Guide to Luxury Recruitment Excellence</p>
        <div style="padding-top: 40px; border-top: 3px solid #c9a962; width: 200px;">
          <p style="font-size: 12pt; color: #c9a962; font-weight: 600;">luxehire.co</p>
        </div>
      </div>
    `;

    // Table of Contents
    const tocPage = `
      <div style="page-break-after: always; padding: 40px; min-height: 90vh;">
        <h2 style="font-size: 28pt; margin-bottom: 40px; color: #1a1a1a; border-bottom: 3px solid #c9a962; padding-bottom: 20px;">Contents</h2>
        <div style="font-size: 14pt; line-height: 2.5;">
          ${[
            "Welcome to LuxeHire",
            "The Luxury Industry", 
            "5-Step Call Process",
            "Job Pitching Mastery",
            "Salary Negotiation",
            "Communication Standards",
            "Brand Directory",
            "Recruiter Checklist"
          ].map((item, i) => `
            <div style="display: flex; justify-content: space-between; border-bottom: 1px dotted #ccc; padding: 12px 0;">
              <span style="font-weight: 500;">${i + 1}. ${item}</span>
              <span style="color: #c9a962;">${i + 3}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Generate content pages
    const pages = Object.entries(pdfContent).map(([key, data], index) => {
      const sectionsHtml = data.sections.map(s => createSection(s.heading, s.content)).join("");
      
      return `
        <div style="page-break-before: always; padding: 40px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; padding-bottom: 15px; border-bottom: 2px solid #c9a962;">
            <span style="color: #c9a962; font-weight: 700; font-size: 12pt;">Module ${index + 1}</span>
            <img src="${luxehireLogo}" alt="LuxeHire" style="height: 40px;" crossorigin="anonymous" />
          </div>
          <h1 style="font-size: 28pt; margin-bottom: 30px; color: #1a1a1a; font-weight: 700;">${data.title}</h1>
          ${sectionsHtml}
        </div>
      `;
    });

    // Combine all content
    container.innerHTML = coverPage + tocPage + pages.join("");

    // Configure html2pdf options for high quality
    const opt = {
      margin: [15, 15, 15, 15],
      filename: "LuxeHire-Induction-Kit.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        letterRendering: true,
        logging: false,
      },
      jsPDF: { 
        unit: "mm", 
        format: "a4", 
        orientation: "portrait" as const,
      },
      pagebreak: { mode: ["css", "legacy"], before: ".page-break" },
    };

    try {
      // Add to DOM temporarily for rendering
      document.body.appendChild(container);
      await new Promise(resolve => setTimeout(resolve, 500)); // Wait for images to load
      
      await html2pdf().set(opt).from(container).save();
    } catch (error) {
      console.error("PDF generation error:", error);
    } finally {
      // Cleanup
      if (container.parentNode) {
        document.body.removeChild(container);
      }
      setIsGenerating(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={generatePDF}
      disabled={isGenerating}
      className="flex items-center gap-2"
    >
      {isGenerating ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      {showText && (
        <span className="hidden sm:inline">
          {isGenerating ? "Generating..." : "Download PDF"}
        </span>
      )}
    </Button>
  );
}
