/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Check, 
  X, 
  ShieldCheck, 
  Smartphone, 
  UserCheck, 
  Lock, 
  ChevronDown, 
  ChevronUp,
  Star,
  Quote
} from 'lucide-react';
import CardGraphic from './components/CardGraphic';

const LOGO_URL = "https://storage.googleapis.com/firebasestorage.googleapis.com/v0/b/firem-8798c.appspot.com/o/cardtrade-logo.png?alt=media&token=5a5a5a5a-5a5a-5a5a-5a5a-5a5a5a5a5a5a"; // Placeholder for the actual logo if needed, but I'll use a text/icon combo for now or a generic placeholder

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do both people need CardTrade?",
      answer: "Yes. To ensure full protection and identity verification, both the buyer and seller must have a CardTrade account. This allows us to verify both parties and secure the transaction from end to end."
    },
    {
      question: "How does holding payment work?",
      answer: "When a deal is secured, the buyer's payment is held in a secure escrow account. The funds are only released to the seller once the buyer confirms receipt of the items or after a set period if tracking shows delivery. This protects buyers from non-delivery and sellers from fraudulent chargebacks."
    },
    {
      question: "What happens if something goes wrong?",
      answer: "If there's a dispute, our dedicated support team steps in. We review the deal terms logged in the app, shipping information, and identity verification details to reach a fair resolution. Our Scam Protection Guarantee covers you for up to $5,000 per transaction."
    },
    {
      question: "How does shipping insurance work?",
      answer: "Every deal run through CardTrade includes built-in shipping insurance. If your package is lost or damaged in transit, you're covered. We handle the claims process so you don't have to deal with carriers directly."
    },
    {
      question: "Is this like PayPal Goods & Services?",
      answer: "It's better. While PayPal G&S offers some protection, it's often abused by scammers and doesn't verify identities. CardTrade is built specifically for the hobby, with verified profiles, deal logging, and specialized protection that PayPal doesn't provide, all while avoiding high marketplace fees."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-brand-light selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-light rounded-lg flex items-center justify-center">
              <Lock className="text-black w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter">CardTrade</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#how-it-works" className="hover:text-brand-light transition-colors">How It Works</a>
            <a href="#protection" className="hover:text-brand-light transition-colors">Protection</a>
            <a href="#testimonials" className="hover:text-brand-light transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-brand-light transition-colors">FAQ</a>
          </div>
          <button className="btn-primary py-2 px-6 text-sm">Download App</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light/10 border border-brand-light/20 text-brand-light text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              The Hobby's Safest Way to Trade
            </div>
            <h1 className="text-6xl md:text-7xl font-black leading-[0.9] tracking-tighter">
              Don’t Get <br />
              <span className="text-brand-light">Scammed</span> & Stop <br />
              Paying Fees.
            </h1>
            <p className="text-xl text-white/60 max-w-lg leading-relaxed">
              Card Trade protects your social deals from start to finish. Never send money blindly again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">Download CardTrade</button>
              <button className="btn-secondary flex items-center justify-center gap-2">
                How It Works
                <Smartphone className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="relative">
            <CardGraphic />
          </div>
        </div>
      </section>

      {/* Risk Section */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-red-500/10 blur-[100px] rounded-full" />
            <div className="relative glass-card p-8 border-red-500/20">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                  <X className="text-red-500 w-6 h-6 shrink-0" />
                  <p className="text-sm font-medium">"I sent the money and then he blocked me."</p>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 opacity-60">
                  <X className="text-red-500 w-6 h-6 shrink-0" />
                  <p className="text-sm font-medium">"The card arrived damaged and the seller won't respond."</p>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 opacity-30">
                  <X className="text-red-500 w-6 h-6 shrink-0" />
                  <p className="text-sm font-medium">"He sent a fake post-it note with my name on it."</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8 order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Card deals get risky when trust isn’t clear.
            </h2>
            <ul className="space-y-4">
              {[
                "You don’t always know who you’re dealing with",
                "Vouches don’t carry from platform to platform",
                "A post-it with a name and date can be easily faked",
                "No recourse if the other party disappears after payment"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-red-500" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-lg text-white/50 italic">
              Collectors avoid marketplaces because of high fees, but social deals bring on risk.
            </p>
            <button className="btn-primary">Download CardTrade</button>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Social Media */}
            <div className="glass-card p-8 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6 text-white/40" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Social Media</h3>
              <ul className="space-y-6 flex-grow">
                <li className="flex items-center gap-3 text-white/60">
                  <Check className="text-green-500 w-5 h-5" /> Fee-free
                </li>
                <li className="flex items-center gap-3 text-white/60">
                  <X className="text-red-500 w-5 h-5" /> Risky
                </li>
                <li className="flex items-center gap-3 text-white/60">
                  <X className="text-red-500 w-5 h-5" /> Trust issues
                </li>
              </ul>
            </div>

            {/* Marketplaces */}
            <div className="glass-card p-8 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-white/40" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Marketplaces</h3>
              <ul className="space-y-6 flex-grow">
                <li className="flex items-center gap-3 text-white/60">
                  <Check className="text-green-500 w-5 h-5" /> Safe
                </li>
                <li className="flex items-center gap-3 text-white/60">
                  <X className="text-red-500 w-5 h-5" /> Expensive
                </li>
                <li className="flex items-center gap-3 text-white/60">
                  <X className="text-red-500 w-5 h-5" /> Fees eat margin
                </li>
              </ul>
            </div>

            {/* Card Trade */}
            <div className="glass-card p-8 border-brand-light/30 bg-brand-light/5 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-light text-black text-[10px] font-black px-3 py-1 rounded-bl-lg uppercase tracking-tighter">
                Best Choice
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Card Trade</h3>
              <ul className="space-y-6 flex-grow">
                <li className="flex items-center gap-3 font-bold">
                  <Check className="text-brand-light w-5 h-5" /> Fee-free
                </li>
                <li className="flex items-center gap-3 font-bold">
                  <Check className="text-brand-light w-5 h-5" /> Safe
                </li>
                <li className="flex items-center gap-3 font-bold">
                  <Check className="text-brand-light w-5 h-5" /> Verified IDs + <br />Optional Free Escrow
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center">
            <button className="btn-primary">Download CardTrade</button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-light/20 to-transparent" />
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">HOW IT WORKS</h2>
          <p className="text-xl text-white/60 leading-relaxed">
            Card Trade brings trust to every deal with verified identities, payments held until completion, and built in scam protection reimbursement if something goes wrong. Keep buying and selling on social, just without the risk and without the fees.
          </p>
        </div>

        <div className="max-w-7xl mx-auto mt-20 grid md:grid-cols-3 gap-12">
          {[
            {
              step: 1,
              title: "Download CardTrade",
              desc: "Get the app on iOS or Android and set up your profile in minutes.",
              icon: <Smartphone className="w-8 h-8" />
            },
            {
              step: 2,
              title: "Verify Your Identity",
              desc: "Government ID and phone verification ensure every account is tied to a real person.",
              icon: <UserCheck className="w-8 h-8" />
            },
            {
              step: 3,
              title: "Secure The Deal",
              desc: "Agree to the terms, log the deal, and lock in the payment with optional escrow.",
              icon: <Lock className="w-8 h-8" />
            }
          ].map((item) => (
            <div key={item.step} className="text-center space-y-6 group">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-light group-hover:border-brand-light/50 transition-colors">
                {item.icon}
              </div>
              <div className="text-xs font-bold text-brand-light uppercase tracking-widest">Step {item.step}</div>
              <h4 className="text-xl font-bold">{item.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto glass-card p-12 text-center border-brand-light/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-light/5 pointer-events-none" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Scam Protection Guarantee</h2>
            <p className="text-2xl font-medium text-brand-light">Run the deal through Card Trade and you’re protected.</p>
            <p className="text-lg text-white/60 leading-relaxed max-w-3xl mx-auto">
              Payments can be secured until delivery is confirmed, and if anything goes wrong, you’re covered. Every deal includes scam protection, shipping coverage, and verified identities on both sides, so scammers can’t slip through or create cloned accounts.
            </p>
            <button className="btn-primary">Download CardTrade</button>
          </div>
        </div>
      </section>

      {/* Equal Protection */}
      <section id="protection" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Equal Protection for Buyers & Sellers</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { title: "Trade with confidence", desc: "Your deal is protected from start to finish" },
                { title: "Know who you’re dealing with", desc: "Verified users with real profiles & ratings" },
                { title: "Skip the fees", desc: "Stop losing money to marketplace and Paypal fees" },
                { title: "Your deal is protected", desc: "Scam protection and shipping insurance included on every deal" }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-light">
                    <Check className="w-5 h-5" />
                    <h4 className="font-bold">{item.title}</h4>
                  </div>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <button className="btn-primary">Download CardTrade</button>
          </div>
          <div className="relative">
             <CardGraphic className="scale-90 opacity-80 grayscale" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-20">The Hobby Loves Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card p-8 space-y-6">
                <div className="flex gap-1 text-brand-light">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white/70 italic leading-relaxed">
                  "CardTrade has completely changed how I buy on Instagram. No more stressing about whether the seller is legit. The identity verification is a game changer."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10" />
                  <div>
                    <div className="font-bold">Collector #{i}042</div>
                    <div className="text-xs text-white/40">Verified User</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <button className="btn-primary">Download CardTrade</button>
          </div>
        </div>
      </section>

      {/* Social Deals */}
      <section className="py-24 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
             <div className="absolute inset-0 bg-brand-light/10 blur-[100px] rounded-full" />
             <div className="relative flex gap-4 justify-center">
               <div className="w-32 h-32 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                 <Smartphone className="w-12 h-12 text-white/20" />
               </div>
               <div className="w-32 h-32 rounded-3xl bg-brand-light/10 border border-brand-light/20 flex items-center justify-center -translate-y-8">
                 <ShieldCheck className="w-12 h-12 text-brand-light" />
               </div>
               <div className="w-32 h-32 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                 <Smartphone className="w-12 h-12 text-white/20" />
               </div>
             </div>
          </div>
          <div className="space-y-8 order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Keep finding deals where you already do.</h2>
            <p className="text-xl text-white/60 leading-relaxed">
              Keep finding deals in Facebook groups, Instagram, and Discord. Card Trade isn’t a marketplace, it’s how you stay protected from scams. Verify who you’re dealing with, secure the payment, and protect every deal without paying fees.
            </p>
            <button className="btn-primary">Download CardTrade</button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-16">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold">{faq.question}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
                {openFaq === i && (
                  <div className="p-6 pt-0 text-white/60 leading-relaxed border-t border-white/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-brand-light text-black text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Trade with confidence. Not risk.</h2>
          <p className="text-xl font-medium opacity-80">
            Keep making deals where you already do, just with verified users, secure payments, and built in protection.
          </p>
          <button className="bg-black text-white font-black py-4 px-12 rounded-full text-xl hover:scale-105 transition-transform">
            Download CardTrade Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-light rounded-lg flex items-center justify-center">
              <Lock className="text-black w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tighter">CardTrade</span>
          </div>
          <p className="text-white/40 text-sm">© 2026 CardTrade. All rights reserved. Built for the hobby.</p>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-brand-light">Privacy Policy</a>
            <a href="#" className="hover:text-brand-light">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
