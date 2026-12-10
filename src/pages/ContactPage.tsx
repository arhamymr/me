import React, { useState } from "react";
import { motion } from "motion/react";
import {
  EnvelopeSimple,
  Copy,
  Check,
  PaperPlaneTilt,
  LinkedinLogo,
  GithubLogo,
  InstagramLogo,
  ArrowSquareOut,
  ChatCircleText,
  ArrowLeft,
} from "@phosphor-icons/react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { ThemeToggle } from "@/src/components/ThemeToggle";
import { Tooltip } from "@/src/components/ui/tooltip";
import { portfolioData } from "@/src/data/portfolioData";

interface ContactPageProps {
  onBack?: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const subject = encodeURIComponent(
      `Inquiry from Portfolio — ${senderName || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Muhammad Arham,\n\n${message}\n\nFrom: ${senderName || "Anonymous"} (${
        senderEmail || "No email provided"
      })`
    );
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
  };

  return (
    <div className="py-10 sm:py-16 space-y-8 animate-in fade-in duration-200">
      {/* Top action bar: Back button & Theme toggle */}
      <div className="flex items-center justify-between pb-4 border-b border-dashed border-border/70">
        <Tooltip content="Return to main view" side="bottom" align="start">
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ x: -2 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            onClick={onBack ? onBack : () => (window.location.hash = "#about")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-1"
          >
            <ArrowLeft size={14} />
            <span>Back to profile</span>
          </motion.button>
        </Tooltip>

        <ThemeToggle tooltipSide="bottom" tooltipAlign="end" />
      </div>

      {/* Page Heading */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Get In Touch
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
          Have an opportunity, question, or just want to say hi? Feel free to reach out directly.
        </p>
      </div>

      <div className="space-y-6 pt-2">
        {/* Email & Online Card */}
        <div className="rounded-xl border border-dashed border-border/70 bg-card/40 p-5 sm:p-6 space-y-5">
          {/* Email Block */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Email
              </div>
              <a
                href={`mailto:${portfolioData.email}`}
                className="text-base text-foreground hover:text-accent transition-colors flex items-center gap-2"
              >
                <EnvelopeSimple size={18} className="text-accent" />
                <span>{portfolioData.email}</span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <Tooltip content={copied ? "Copied to clipboard" : "Copy email address"}>
                <Button
                  id="copy-email-btn"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="gap-2 text-xs"
                >
                  {copied ? (
                    <>
                      <Check size={16} className="text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} weight="regular" />
                      <span>Copy Email</span>
                    </>
                  )}
                </Button>
              </Tooltip>

              <Tooltip content="Open default mail app">
                <Button asChild size="sm" className="gap-2 text-xs">
                  <a href={`mailto:${portfolioData.email}`}>
                    <EnvelopeSimple size={16} />
                    <span>Send Email</span>
                  </a>
                </Button>
              </Tooltip>
            </div>
          </div>

          {/* Online Block */}
          <div className="pt-4 border-t border-dashed border-border/60">
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
              Online
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Tooltip content="Open LinkedIn profile" className="w-full">
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between p-2.5 rounded-lg border border-dashed border-border/70 bg-background hover:bg-muted/60 transition-colors text-xs font-medium"
                >
                  <div className="flex items-center gap-2">
                    <LinkedinLogo size={18} weight="fill" className="text-blue-500" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowSquareOut size={14} weight="regular" className="text-muted-foreground" />
                </a>
              </Tooltip>

              <Tooltip content="Open GitHub profile" className="w-full">
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between p-2.5 rounded-lg border border-dashed border-border/70 bg-background hover:bg-muted/60 transition-colors text-xs font-medium"
                >
                  <div className="flex items-center gap-2">
                    <GithubLogo size={18} weight="fill" />
                    <span>GitHub</span>
                  </div>
                  <ArrowSquareOut size={14} weight="regular" className="text-muted-foreground" />
                </a>
              </Tooltip>

              <Tooltip content="Open Instagram profile" className="w-full">
                <a
                  href={portfolioData.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between p-2.5 rounded-lg border border-dashed border-border/70 bg-background hover:bg-muted/60 transition-colors text-xs font-medium"
                >
                  <div className="flex items-center gap-2">
                    <InstagramLogo size={18} weight="fill" className="text-pink-500" />
                    <span>Instagram</span>
                  </div>
                  <ArrowSquareOut size={14} weight="regular" className="text-muted-foreground" />
                </a>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Send a Quick Note Form */}
        <div className="rounded-xl border border-dashed border-border/70 bg-card/40 p-5 sm:p-6">
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-dashed border-border/60">
              <ChatCircleText size={18} className="text-accent" />
              <span className="text-sm font-medium text-foreground">
                Send a Quick Note
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-foreground"
                >
                  Your Name
                </label>
                <Input
                  id="contact-name"
                  placeholder="e.g. Alex Smith"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="text-sm bg-background"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-foreground"
                >
                  Your Email
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="e.g. alex@example.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="text-sm bg-background"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-foreground"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Briefly describe your project, timeline, or how I can help..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="text-sm bg-background"
              />
            </div>

            <Tooltip content="Draft email with message" className="w-full">
              <Button
                id="submit-message-btn"
                type="submit"
                variant="outline"
                className="w-full gap-2 text-sm border-dashed border-input hover:border-accent hover:text-accent text-foreground hover:bg-accent/10 shadow-xs"
              >
                <PaperPlaneTilt size={16} />
                Draft & Send Message
              </Button>
            </Tooltip>

            {sentSuccess && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 text-center pt-1 font-medium">
                Opening your email client...
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
