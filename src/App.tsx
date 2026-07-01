import React from 'react';
import { CheckCircle, Zap, Shield, BarChart3, ArrowRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-indigo-600">Nexus</div>
        <div className="hidden md:flex gap-8 font-medium">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          <a href="#testimonials" className="hover:text-indigo-600">Testimonials</a>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-indigo-700 transition">Get Started</button>
      </nav>

      {/* Hero */}
      <header className="max-w-7xl mx-auto px-8 py-20 text-center">
        <h1 className="text-6xl font-extrabold mb-6 tracking-tight">Build your future with <span className="text-indigo-600">Nexus</span></h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">The all-in-one platform to manage your team, track progress, and scale your business effortlessly.</p>
        <button className="bg-slate-900 text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center gap-2 mx-auto hover:bg-slate-800 transition">
          Start Free Trial <ArrowRight size={20} />
        </button>
      </header>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-12">
          {[ 
            { icon: Zap, title: 'Lightning Fast', desc: 'Optimized performance for maximum productivity.' },
            { icon: Shield, title: 'Secure by Design', desc: 'Enterprise-grade security for your peace of mind.' },
            { icon: BarChart3, title: 'Advanced Analytics', desc: 'Data-driven insights to grow your business.' }
          ].map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
              <f.icon className="text-indigo-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold mb-16">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {['Starter', 'Pro'].map((tier, i) => (
              <div key={i} className="border-2 border-slate-100 p-10 rounded-3xl">
                <h3 className="text-2xl font-bold mb-4">{tier}</h3>
                <p className="text-5xl font-extrabold mb-8">${i === 0 ? '29' : '99'}<span className="text-lg text-slate-400 font-normal">/mo</span></p>
                <ul className="space-y-4 mb-8 text-left">
                  {['Unlimited Projects', 'Team Collaboration', '24/7 Support'].map(feat => (
                    <li key={feat} className="flex items-center gap-2"><CheckCircle size={20} className="text-green-500" /> {feat}</li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-xl font-bold bg-indigo-600 text-white">Choose {tier}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-slate-500 border-t">
        <p>&copy; 2024 Nexus SaaS. All rights reserved.</p>
      </footer>
    </div>
  );
}