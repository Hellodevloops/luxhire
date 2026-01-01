import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckSquare, Square, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { PDFGenerator } from "@/components/PDFGenerator";

const dailyTasks = [
  "Review pipeline - who's hot, who needs a push?",
  "Make 45-50 sourcing calls (no excuses, just dial)",
  "Follow up with pending candidates - chase that resume!",
  "Update tracker - messy data = missed placements",
  "Send WhatsApp/email follow-ups to today's calls",
  "Quick update to team lead - show you're crushing it",
];

const weeklyTasks = [
  "Sync with clients - what's actually hot right now?",
  "Add new profiles to database - grow your pipeline",
  "Chase candidates in interview process - keep momentum",
  "Check your numbers - calls → submissions → interviews",
  "Research brands, market news - stay ahead",
  "Team meeting - share wins, steal ideas from top performers",
];

const qualityStandards = [
  {
    area: "Call Game",
    standards: [
      "Confident intro - no CSR vibes",
      "Pitch the dream, not just the job",
      "Handle objections like a boss",
      "Always close for next step",
      "Log notes within 5 mins - memory fades fast",
    ],
  },
  {
    area: "Candidate Quality",
    standards: [
      "Relevant experience - verified, not assumed",
      "Communication assessed on call",
      "Salary aligned with reality",
      "Genuine luxury interest - not just any job",
      "Resume reviewed before submission",
    ],
  },
  {
    area: "Stay Organized",
    standards: [
      "Every interaction logged",
      "Docs properly saved - no hunting later",
      "Interview feedback captured same day",
      "Offer details documented",
      "Joining confirmation locked in",
    ],
  },
];

const kpis = [
  { metric: "Sourcing Calls/Day", target: "45-50", description: "New candidates - keep the pipeline flowing" },
  { metric: "Submissions/Week", target: "10-15", description: "Quality candidates sent to clients" },
  { metric: "Interviews/Week", target: "5-8", description: "Candidates actually meeting clients" },
  { metric: "Offer Conversion", target: "60%+", description: "Offers accepted - your closing rate" },
  { metric: "Speed to Submit", target: "48 hrs", description: "Requirement to first submission - speed wins" },
  { metric: "Candidate Rating", target: "4.5+/5", description: "They should love working with you" },
];

export default function Checklist() {
  const [checkedDaily, setCheckedDaily] = useState<number[]>([]);
  const [checkedWeekly, setCheckedWeekly] = useState<number[]>([]);

  const toggleDaily = (index: number) => {
    setCheckedDaily((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleWeekly = (index: number) => {
    setCheckedWeekly((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-gold text-sm font-medium">
          <CheckSquare className="h-4 w-4" />
          <span>Module 8</span>
        </div>
        <h1 className="module-title">Your Daily Playbook</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Winners have systems. This is yours. Follow this daily and weekly, track your 
          numbers, and watch yourself become unstoppable.
        </p>
      </div>

      {/* Download Button */}
      <div className="flex justify-end no-print">
        <PDFGenerator variant="outline" showText={true} />
      </div>

      {/* Daily Checklist */}
      <section className="content-card">
        <h2 className="section-title">Daily Non-Negotiables</h2>
        <p className="text-muted-foreground text-sm mb-4">
          Do these EVERY day. No excuses. This is what separates top performers from average.
        </p>
        <div className="space-y-3">
          {dailyTasks.map((task, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors"
              onClick={() => toggleDaily(index)}
            >
              {checkedDaily.includes(index) ? (
                <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
              ) : (
                <Square className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              )}
              <span
                className={`text-sm ${
                  checkedDaily.includes(index)
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {task}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-right text-sm text-muted-foreground no-print">
          {checkedDaily.length} of {dailyTasks.length} completed
        </div>
      </section>

      {/* Weekly Checklist */}
      <section className="content-card">
        <h2 className="section-title">Weekly Power Moves</h2>
        <p className="text-muted-foreground text-sm mb-4">
          Block time for these every week. This is how you level up.
        </p>
        <div className="space-y-3">
          {weeklyTasks.map((task, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors"
              onClick={() => toggleWeekly(index)}
            >
              {checkedWeekly.includes(index) ? (
                <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
              ) : (
                <Square className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              )}
              <span
                className={`text-sm ${
                  checkedWeekly.includes(index)
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {task}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-right text-sm text-muted-foreground no-print">
          {checkedWeekly.length} of {weeklyTasks.length} completed
        </div>
      </section>

      {/* Quality Standards */}
      <section className="content-card print-break">
        <h2 className="section-title">Quality = Reputation = Money</h2>
        <p className="text-muted-foreground text-sm mb-6">
          Cut corners here and you'll pay for it later. Do it right every time.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {qualityStandards.map((area) => (
            <div key={area.area}>
              <h3 className="font-semibold font-display text-gold mb-3">{area.area}</h3>
              <ul className="space-y-2">
                {area.standards.map((standard, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0"></span>
                    {standard}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section className="content-card">
        <h2 className="section-title">Know Your Numbers</h2>
        <p className="text-muted-foreground text-sm mb-6">
          What gets measured gets managed. Track these weekly. If you're below target, you know what to fix.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold">Metric</th>
                <th className="text-left py-3 px-2 font-semibold">Target</th>
                <th className="text-left py-3 px-2 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map((kpi, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3 px-2 font-medium">{kpi.metric}</td>
                  <td className="py-3 px-2 text-gold font-semibold">{kpi.target}</td>
                  <td className="py-3 px-2 text-muted-foreground">{kpi.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Reference */}
      <section className="content-card">
        <h2 className="section-title">Quick Reference - Print This!</h2>
        <p className="text-muted-foreground text-sm mb-6">
          Stick this next to your screen. Glance at it before every call.
        </p>
        <div className="bg-secondary rounded-lg p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Call Flow (Keep It Moving)</h3>
              <ol className="space-y-1 text-sm text-muted-foreground">
                <li>1. Friendly intro (15 sec) - "Hey [Name]! How are you?"</li>
                <li>2. Quick hook (30 sec) - Why you're calling</li>
                <li>3. The pitch (2-3 min) - Sell the dream</li>
                <li>4. Handle objections - Don't let them escape</li>
                <li>5. Close hard - Lock next step</li>
              </ol>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Power Phrases</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• "Hey [Name]! How's it going, man?"</li>
                <li>• "I've got something exciting for you..."</li>
                <li>• "This isn't just a job, it's a career upgrade"</li>
                <li>• "They're moving fast on this one"</li>
                <li>• "What's your number? Let's make this work"</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Always Get (Non-Negotiable)</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Updated resume - "Send it today"</li>
                <li>• Current CTC & expectations - The real numbers</li>
                <li>• Notice period - Can they move fast?</li>
                <li>• Location preference - No surprises later</li>
                <li>• Best way to reach them</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">After Every Call (5 mins max)</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Log it - key details, salary, interest level</li>
                <li>• WhatsApp/email follow-up</li>
                <li>• Set reminder for next action</li>
                <li>• Update status - hot/warm/cold</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Completion */}
      <section className="content-card bg-gold/5 border-gold">
        <div className="text-center py-6">
          <h2 className="section-title text-gold">You're Ready. Now Go Crush It. 🚀</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            You've got the knowledge, the scripts, the mindset. Now it's about execution. 
            Make the calls, build the relationships, close the deals. The luxury industry 
            is waiting for you. Welcome to the team - now let's make some money.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="outline" asChild>
              <Link to="/">Back to Start</Link>
            </Button>
            <PDFGenerator variant="default" />
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-start pt-6">
        <Button variant="outline" asChild>
          <Link to="/brand-directory">← Brand Directory</Link>
        </Button>
      </div>
    </div>
  );
}
