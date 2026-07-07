"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckMark } from "@/components/shared/icons";
import { contactTopics } from "@/lib/data";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // In production this would POST to a route handler / CRM.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[22px] border border-line-strong bg-white p-6 shadow-[0_24px_60px_rgba(51,80,100,0.08)] sm:p-10">
        <div className="flex flex-col items-center gap-4 px-4 py-12 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-[#eaf7ff]">
            <CheckMark className="h-7 w-7 text-brand" strokeWidth={2.4} />
          </span>
          <h3 className="m-0 font-display text-[22px] font-semibold text-charcoal">
            Thanks — your message is on its way.
          </h3>
          <p className="m-0 max-w-[340px] font-sans text-[14.5px] leading-[1.65] text-muted">
            We&apos;ll get back to you within one business day.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={() => setSent(false)}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[22px] border border-line-strong bg-white p-6 shadow-[0_24px_60px_rgba(51,80,100,0.08)] sm:p-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
          <div>
            <Label htmlFor="ntx-name">Your name</Label>
            <Input id="ntx-name" name="name" placeholder="Alex Rivera" required />
          </div>
          <div>
            <Label htmlFor="ntx-email">Work email</Label>
            <Input
              id="ntx-email"
              name="email"
              type="email"
              placeholder="alex@company.com"
              required
            />
          </div>
        </div>
        <div>
          <Label htmlFor="ntx-company">Company</Label>
          <Input id="ntx-company" name="company" placeholder="Company name" />
        </div>
        <div>
          <Label htmlFor="ntx-topic">What do you need?</Label>
          <Select name="topic" defaultValue={contactTopics[0]}>
            <SelectTrigger id="ntx-topic">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {contactTopics.map((topic) => (
                <SelectItem key={topic} value={topic}>
                  {topic}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="ntx-message">Message</Label>
          <Textarea
            id="ntx-message"
            name="message"
            rows={5}
            placeholder="A few lines about your project, timeline, or question…"
            required
          />
        </div>
        <Button type="submit" size="block">
          Send message
        </Button>
        <span className="text-center font-sans text-[12.5px] font-medium text-faint">
          No newsletters, no spam — just a reply from a human.
        </span>
      </form>
    </div>
  );
}
