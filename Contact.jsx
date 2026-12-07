import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { site } from '../content/site'
import { Kicker, Lines, Magnetic, Reveal, GlassOrb, GlassRing } from './ui'

export const CONTACT_ICONS = { mail: Mail, github: Github, linkedin: Linkedin, whatsapp: MessageCircle }

function ContactLink({ l, i }) {
  const Icon = CONTACT_ICONS[l.icon] || ArrowUpRight
  const [copied, setCopied] = useState(false)
  const ext = !l.href.startsWith('mailto:')
  const copy = async (e) => {
    e.preventDefault(); e.stopPropagation()
    try { await navigator.clipboard.writeText(l.value); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {}
  }
  return (
    <Reveal delay={0.08 * i} y={40}>
      <Magnetic strength={0.12} className="block w-full">
        <div className="relative">
          <a href={l.href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={`${l.label}: ${l.value}${ext ? ' (opens in a new tab)' : ''}`}
            className="glass glass-hover group flex items-center gap-5 overflow-hidden rounded-[1.8rem] p-5 pr-6 sm:p-6">
            <span className="glass glass-burgundy relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-floral transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
              <Icon className="relative z-10 h-6 w-6" strokeWidth={1.5} />
            </span>
            <span className="relative z-10 min-w-0 flex-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-bone/60">{l.label}</span>
              <span className="mt-1 block truncate font-display text-[17px] font-semibold tracking-tight text-floral sm:text-xl">{l.value}</span>
            </span>
            <ArrowUpRight className={`relative z-10 h-6 w-6 shrink-0 text-bone transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-floral ${l.copy ? 'mr-10' : ''}`} strokeWidth={1.25} />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-[1100ms] group-hover:translate-x-[330%]" />
          </a>
          {l.copy && (
            <button type="button" onClick={copy} aria-label="Copy email address" className="absolute right-5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/5 text-bone transition hover:bg-white/15 hover:text-floral sm:right-6">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          )}
        </div>
      </Magnetic>
    </Reveal>
  )
}

export default function Contact() {
  const c = site.contact
  return (
    <section id="contact" className="relative isolate overflow-hidden px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:pt-44" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%]" style={{ background: 'radial-gradient(70% 70% at 50% 100%, rgba(109,0,26,.55), transparent 70%)' }} aria-hidden />
      <div className="pointer-events-none absolute -right-24 top-24 -z-10 hidden lg:block" aria-hidden><GlassRing size={420} className="opacity-50" /></div>
      <div className="pointer-events-none absolute right-[14%] top-[62%] -z-10 hidden lg:block" aria-hidden><GlassOrb size={70} variant="alt" /></div>
      <div className="mx-auto max-w-[1280px]">
        <Reveal><Kicker index="05">{c.kicker}</Kicker></Reveal>
        <h2 id="contact-title" className="mt-10 font-display text-[clamp(2.6rem,11.5vw,4.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] sm:text-[clamp(3.6rem,9.4vw,7rem)] lg:text-[clamp(4.2rem,8.4vw,9rem)]">
          <Lines lines={c.headline} lineClassName={(i) => (i === 1 ? 'text-gradient-bone' : i === 2 ? 'font-serif font-normal normal-case italic tracking-[-0.02em] text-bone' : 'text-floral')} stagger={0.12} />
        </h2>
        <Reveal delay={0.2} className="mt-10 max-w-xl"><p className="text-lg leading-relaxed text-bone/80">{c.text}</p></Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-20">
          {c.links.map((l, i) => <ContactLink key={l.id} l={l} i={i} />)}
        </div>
      </div>
    </section>
  )
}
