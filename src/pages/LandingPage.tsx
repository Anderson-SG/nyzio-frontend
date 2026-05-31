import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cloud, TrendingDown, Shield, Zap, BarChart3, ArrowRight,
  CheckCircle, Server, ChevronRight, DollarSign
} from 'lucide-react';
import { Logo } from '../components/Logo';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f1a]/80 backdrop-blur-xl border-b border-[#2d2d3f]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo size="sm" />
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-[#9ca3af] hover:text-white transition">Features</a>
            <a href="#how-it-works" className="text-sm text-[#9ca3af] hover:text-white transition">How it works</a>
            <a href="#pricing" className="text-sm text-[#9ca3af] hover:text-white transition">Pricing</a>
            <Link
              to="/login"
              className="text-sm text-[#9ca3af] hover:text-white transition"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium px-5 py-2 rounded-lg transition"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4f46e5]/10 via-transparent to-[#7c3aed]/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-[#1e1e2e] border border-[#3f3f55] rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-[#9ca3af]">Now supporting AWS, GCP, and Azure</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Cloud costs that{' '}
            <span className="bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent">
              stay under control
            </span>
          </h1>
          <p className="text-xl text-[#9ca3af] max-w-2xl mx-auto mb-10">
            Nyzio connects to your cloud, analyzes spending, identifies waste,
            and shows you exactly how to save money — in minutes, not weeks.
          </p>
          <div className="flex items-center justify-center gap-4 mb-12">
            <Link
              to="/signup"
              className="bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium px-8 py-3 rounded-lg flex items-center gap-2 transition"
            >
              Start for free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="border border-[#3f3f55] hover:border-[#6b7280] px-8 py-3 rounded-lg transition"
            >
              See how it works
            </a>
          </div>

          {/* Dashboard mockup */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] rounded-2xl blur opacity-20" />
            <div className="relative bg-[#1e1e2e] border border-[#3f3f55] rounded-2xl overflow-hidden">
              <img
                src="/dashboard-preview.png"
                alt="Nyzio Dashboard"
                className="w-full"
              />
              <div className="p-6 text-left">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { label: 'Total Cost', value: '$12,458', change: '+12%', color: 'red' },
                    { label: 'Waste', value: '$2,134', change: '-8%', color: 'green' },
                    { label: 'Savings', value: '$5,720', change: '+24%', color: 'green' },
                  ].map((card) => (
                    <div key={card.label} className="bg-[#242424] rounded-lg p-4">
                      <p className="text-xs text-[#9ca3af] mb-1">{card.label}</p>
                      <div className="flex items-end gap-2">
                        <span className="text-xl font-bold">{card.value}</span>
                        <span className={`text-xs ${card.color === 'green' ? 'text-green-400' : 'text-red-400'}`}>
                          {card.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="h-40 bg-gradient-to-t from-[#4f46e5]/10 to-transparent rounded-lg flex items-end px-4 pb-4">
                  {[40,55,35,70,50,80,65,60,75,55,85,70].map((h,i) => (
                    <div key={i} className="flex-1 bg-[#4f46e5]/60 rounded-t mx-0.5" style={{height:`${h}%`}} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#2d2d3f] py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '30%+', label: 'Average savings' },
            { value: '<5 min', label: 'Setup time' },
            { value: '3', label: 'Cloud providers' },
            { value: '24/7', label: 'Monitoring' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent">{stat.value}</p>
              <p className="text-sm text-[#9ca3af] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to cut cloud costs</h2>
            <p className="text-[#9ca3af] max-w-xl mx-auto">
              From automatic analysis to actionable recommendations — Nyzio does the heavy lifting so you don't have to.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Cloud,
                title: 'Multi-cloud support',
                desc: 'Connect AWS, Google Cloud, and Azure. See all your spending in one unified dashboard.',
              },
              {
                icon: TrendingDown,
                title: 'Smart waste detection',
                desc: 'Our AI finds unused resources, oversized instances, idle VMs, and forgotten storage buckets.',
              },
              {
                icon: Zap,
                title: 'Instant recommendations',
                desc: 'Get actionable suggestions with projected savings. One click to apply where possible.',
              },
              {
                icon: Shield,
                title: 'Security-first',
                desc: 'Read-only permissions. Your infrastructure stays untouched — we only analyze billing data.',
              },
              {
                icon: BarChart3,
                title: 'Beautiful reports',
                desc: 'Export cost reports, share with your team, or present to leadership. PDF and CSV ready.',
              },
              {
                icon: Server,
                title: 'Service breakdown',
                desc: 'Drill down to the individual service level. EC2, S3, Lambda, BigQuery — everywhere.',
              },
            ].map((f) => (
              <div key={f.title} className="bg-[#1e1e2e] border border-[#2d2d3f] rounded-xl p-6 hover:border-[#4f46e5]/30 transition group">
                <div className="w-10 h-10 bg-[#4f46e5]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4f46e5]/20 transition">
                  <f.icon className="w-5 h-5 text-[#4f46e5]" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-[#9ca3af]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-[#0f0f1a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How Nyzio works</h2>
            <p className="text-[#9ca3af]">Three steps to cloud savings</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector lines */}
            <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-[#4f46e5]/30 via-[#7c3aed]/30 to-[#4f46e5]/30" />

            {[
              { step: '01', icon: Cloud, title: 'Connect', desc: 'Link your cloud account with one click. We use secure read-only access.' },
              { step: '02', icon: BarChart3, title: 'Analyze', desc: 'We scan your usage, costs, and configurations across all services.' },
              { step: '03', icon: DollarSign, title: 'Save', desc: 'Receive tailored recommendations and watch your bill drop.' },
            ].map((s) => (
              <div key={s.step} className="bg-[#1e1e2e] border border-[#2d2d3f] rounded-xl p-8 text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] rounded-full flex items-center justify-center mx-auto mb-6">
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-bold text-[#4f46e5] tracking-widest">STEP {s.step}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{s.title}</h3>
                <p className="text-sm text-[#9ca3af]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-[#9ca3af]">Start free. Upgrade when you ready.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: 'Free',
                price: '$0',
                desc: 'For individuals exploring',
                features: ['1 cloud provider', 'Dashboard overview', 'Basic recommendations', '7-day history'],
                cta: 'Start free',
                primary: false,
              },
              {
                name: 'Pro',
                price: '$49',
                period: '/month',
                desc: 'For growing teams',
                features: ['3 cloud providers', 'Advanced analytics', 'Priority recommendations', 'Unlimited history', 'Team collaboration', 'PDF/CSV reports'],
                cta: 'Start 14-day trial',
                primary: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                desc: 'For large organizations',
                features: ['Everything in Pro', 'Custom integrations', 'SSO & SAML', 'Dedicated support', 'SLA guarantee', 'On-prem option'],
                cta: 'Contact sales',
                primary: false,
              },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-xl p-6 ${plan.primary ? 'bg-gradient-to-b from-[#4f46e5]/20 to-[#1e1e2e] border-2 border-[#4f46e5]' : 'bg-[#1e1e2e] border border-[#2d2d3f]'}`}>
                <h3 className="font-semibold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-sm text-[#9ca3af]">{plan.period}</span>}
                </div>
                <p className="text-sm text-[#9ca3af] mb-6">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`block text-center py-2.5 rounded-lg font-medium transition ${
                    plan.primary
                      ? 'bg-[#4f46e5] hover:bg-[#4338ca] text-white'
                      : 'border border-[#3f3f55] hover:border-[#6b7280]'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] rounded-2xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgNjBWMGg2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')] opacity-30" />
            <h2 className="text-3xl font-bold text-white mb-4 relative">
              Ready to cut your cloud bill?
            </h2>
            <p className="text-white/80 mb-8 relative">
              Join hundreds of teams already saving with Nyzio.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-white text-[#4f46e5] font-bold px-8 py-3 rounded-lg hover:bg-white/90 transition relative"
            >
              Get started free
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2d2d3f] py-12 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo size="sm" />
          <p className="text-sm text-[#6b7280]">© 2026 Nyzio Tech. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-[#6b7280] hover:text-white transition">Privacy</a>
            <a href="#" className="text-sm text-[#6b7280] hover:text-white transition">Terms</a>
            <a href="#" className="text-sm text-[#6b7280] hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
