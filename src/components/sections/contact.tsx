"use client";

import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";

import { FacebookIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

const contactCards = [
  {
    icon: Phone,
    label: "Call or WhatsApp Us",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
  },
  {
    icon: Mail,
    label: "Email Us",
    value: siteConfig.contact.email,
    href: siteConfig.contact.emailHref,
  },
  {
    icon: MapPin,
    label: "Visit Our Store",
    value: siteConfig.location.full,
    href: `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.location.full)}`,
  },
  {
    icon: FacebookIcon,
    label: "Follow Us",
    value: "S S Store & Suppliers, Bardibas",
    href: siteConfig.contact.facebook,
  },
];

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Website enquiry from ${name || "a customer"}`;
    const body = [`Name: ${name}`, `Phone: ${phone}`, "", message].join("\n");
    const mailtoUrl = `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, "_self");
  };

  return (
    <section id="contact" className="bg-secondary/40 py-20 sm:py-28">
      <div className="container-brand">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's Secure Your Property"
          description="Reach out for a free consultation, or drop by our store in Bardibas — we're happy to talk through your needs."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div className="flex flex-col gap-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="group flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold wrap-break-word text-foreground">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Clock className="size-4.5 text-brand-600" />
                Store Hours
              </div>
              <ul className="space-y-1.5">
                {siteConfig.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{h.day}</span>
                    <span className="font-medium text-foreground">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <iframe
                title="SS Store and Suppliers location — Bardibas, Mahottari"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3555.25836467905!2d85.8938731!3d26.990375699999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec73031d953a3b%3A0x245947fda0656f73!2sS%20S%20Store%20And%20Suppliers!5e0!3m2!1sen!2snp!4v1785938764827!5m2!1sen!2snp"
                className="h-64 w-full grayscale-15"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Send Us a Message
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill in the form and it will open in your email app, ready to send
              to us.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-name">Full Name</Label>
                  <Input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-phone">Phone Number</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98X XXXXXXX"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-message">What do you need?</Label>
                <Textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your property and security needs..."
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-11 w-full bg-brand-700 text-white hover:bg-brand-800 sm:w-fit">
                Send Message
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
