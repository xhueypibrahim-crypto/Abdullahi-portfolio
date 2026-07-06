"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact } from "@/lib/data";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "abdullahi-ibrahim-ahmed",
    href: contact.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "abdullahi-ibrahim-ahmed",
    href: contact.github,
  },
  {
    icon: Phone,
    label: "Phone",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: contact.location,
    href: undefined,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk finance, research, or opportunity."
          description="Open to scholarship opportunities, research collaboration, and conversations about Somalia's financial future."
          align="center"
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-2">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            const content = (
              <>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06]">
                  <Icon size={19} className="text-gold-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gold-400/80">
                    {item.label}
                  </p>
                  <p className="mt-1 truncate text-ink-100">{item.value}</p>
                </div>
                {item.href && (
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-ink-500 transition-colors group-hover:text-gold-400"
                  />
                )}
              </>
            );

            const className =
              "glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:border-gold-400/30 hover:-translate-y-0.5";

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
