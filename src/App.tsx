import React, { useState } from 'react';
import { Zap, Users, BarChart3, CheckCircle2, ChevronDown } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">Flowdesk</div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-full font-medium hover:bg-indigo-700 transition">Get Started</button>
      </nav>

      <header className="text-center py-20 px-4">
        <h1 className="text-6xl font-extrabold tracking-tight mb-6">Manage projects with <span className="text-indigo-600">clarity</span>.</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">Flowdesk helps teams streamline workflows, automate repetitive tasks, and visualize progress in real-time.</p>
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" className="rounded-xl shadow-2xl max-w-5xl mx-auto" alt="Dashboard" />
      </header>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-12">
          {[ 
            { icon: Zap, title: 'Automation', desc: 'Automate your repetitive tasks with custom triggers.' },
            { icon: Users, title: 'Collaboration', desc: 'Real-time updates and seamless team communication.' },
            { icon: BarChart3, title: 'Analytics', desc: 'Deep insights into your team performance and velocity.' }
          ].map((f, i) => (
            <div key={i} className="p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition">
              <f.icon className="w-12 h-12 text-indigo-600 mb-6" />
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Simple, transparent pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {['Starter', 'Pro', 'Enterprise'].map((tier, i) => (
              <div key={tier} className="p-8 bg-white rounded-2xl border border-slate-200">
                <h3 className="text-lg font-semibold">{tier}</h3>
                <div className="text-4xl font-bold my-6">${i * 20 + 10}<span className="text-lg text-slate-400">/mo</span></div>
                <ul className="space-y-4 mb-8">
                  {['Task Management', 'Team Chat', 'Basic Reports'].map(feat => (
                    <li key={feat} className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-indigo-500" /> {feat}</li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition">Choose {tier}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-indigo-900 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to boost your productivity?</h2>
        <button className="bg-white text-indigo-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition">Start your free trial</button>
      </section>
    </div>
  );
}