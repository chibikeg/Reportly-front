import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  BarChart3,
  FileText,
  Mail,
  Clock,
  Shield,
  Zap,
  CheckCircle2,
  ArrowRight,
  Moon,
  Sun,
  TrendingUp,
  Users,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Founder at GrowthLabs',
    content:
      'Reportly cut our monthly reporting time from 12 hours to under 30 minutes. Our clients love the branded PDFs.',
    avatar: 'SC',
  },
  {
    name: 'Marcus Rivera',
    role: 'Agency Owner at PixelPulse',
    content:
      'The scheduled delivery feature is a game changer. Reports go out every Monday morning without me lifting a finger.',
    avatar: 'MR',
  },
  {
    name: 'Aisha Patel',
    role: 'Head of Marketing at Nova Digital',
    content:
      'Clean UI, fast PDF generation, and excellent white-label options. Exactly what we needed for our 40+ clients.',
    avatar: 'AP',
  },
];

const featureSlides = [
  {
    title: 'Beautiful PDF Reports',
    description: 'Generate professional, branded reports in one click with charts and key metrics.',
    icon: <FileText size={28} />,
  },
  {
    title: 'Automatic Email Delivery',
    description: 'Send reports directly to clients on a schedule. No more manual follow-ups.',
    icon: <Mail size={28} />,
  },
  {
    title: 'Live Dashboards',
    description: 'Interactive charts and real-time metrics your team can check anytime.',
    icon: <BarChart3 size={28} />,
  },
  {
    title: 'White-label Ready',
    description: 'Add your logo and brand colors so every report looks like it came from you.',
    icon: <Shield size={28} />,
  },
];

export default function Landing() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [featureIndex, setFeatureIndex] = useState(0);

  // Auto-play testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Auto-play features
  useEffect(() => {
    const timer = setInterval(() => {
      setFeatureIndex((prev) => (prev + 1) % featureSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextFeature = () => {
    setFeatureIndex((prev) => (prev + 1) % featureSlides.length);
  };

  const prevFeature = () => {
    setFeatureIndex((prev) => (prev - 1 + featureSlides.length) % featureSlides.length);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Navbar */}
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
              <BarChart3 className="text-white" size={16} />
            </div>
            <span className="text-xl font-bold tracking-tight">Reportly</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition">
              Features
            </a>
            <a href="#testimonials" className="hover:text-slate-900 dark:hover:text-white transition">
              Testimonials
            </a>
            <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white transition">
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link
              to="/login"
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-2 transition"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition shadow-sm"
            >
              Start free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-sm font-medium px-3.5 py-1.5 rounded-full mb-8">
          <Zap size={14} />
          Built for modern marketing agencies
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl mx-auto">
          Client reports that{' '}
          <span className="text-indigo-600 dark:text-indigo-400">write themselves</span>
        </h1>

        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Stop spending hours every month building reports. Generate beautiful branded PDFs,
          schedule delivery, and automatically email them to clients.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
          >
            Start for free
            <ArrowRight size={18} />
          </Link>
          <a
            href="#features"
            className="px-8 py-3.5 rounded-xl font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* Feature Carousel */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="relative bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 md:p-12 overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={prevFeature}
              className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {featureSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setFeatureIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === featureIndex
                      ? 'bg-indigo-600 w-6'
                      : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextFeature}
              className="p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="text-center transition-all duration-500">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600 dark:text-indigo-400">
              {featureSlides[featureIndex].icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">
              {featureSlides[featureIndex].title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              {featureSlides[featureIndex].description}
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">
              Everything you need to impress clients
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              From data collection to delivery — Reportly handles the entire reporting workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <FileText className="text-indigo-600 dark:text-indigo-400" size={22} />,
                title: 'Beautiful PDF Reports',
                desc: 'Generate branded, professional PDFs in one click with charts and key metrics.',
              },
              {
                icon: <Mail className="text-indigo-600 dark:text-indigo-400" size={22} />,
                title: 'Automatic Email Delivery',
                desc: 'Schedule reports and automatically send them to clients.',
              },
              {
                icon: <Clock className="text-indigo-600 dark:text-indigo-400" size={22} />,
                title: 'Scheduled Reports',
                desc: 'Set it and forget it. Weekly or monthly reports run automatically.',
              },
              {
                icon: <BarChart3 className="text-indigo-600 dark:text-indigo-400" size={22} />,
                title: 'Live Dashboards',
                desc: 'Interactive charts and metrics your team can check anytime.',
              },
              {
                icon: <Shield className="text-indigo-600 dark:text-indigo-400" size={22} />,
                title: 'Multi-tenant & Secure',
                desc: 'Each agency gets its own workspace. Client data stays isolated.',
              },
              {
                icon: <Zap className="text-indigo-600 dark:text-indigo-400" size={22} />,
                title: 'Ready for Google Analytics',
                desc: 'Connect GA4 and pull real data. Structure is already built-in.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition"
              >
                <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section id="testimonials" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Loved by agencies</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              See what agency owners are saying about Reportly
            </p>
          </div>

          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 md:p-12 shadow-sm">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            <blockquote className="text-center text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed min-h-[100px] transition-opacity duration-500">
              “{testimonials[testimonialIndex].content}”
            </blockquote>

            <div className="mt-8 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-semibold mb-3">
                {testimonials[testimonialIndex].avatar}
              </div>
              <p className="font-semibold">{testimonials[testimonialIndex].name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {testimonials[testimonialIndex].role}
              </p>
            </div>

            {/* Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              <button
                onClick={prevTestimonial}
                className="pointer-events-auto p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextTestimonial}
                className="pointer-events-auto p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === testimonialIndex
                      ? 'bg-indigo-600 w-6'
                      : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">Simple, transparent pricing</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Start free. Upgrade when you’re ready.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$0',
                period: 'forever',
                features: ['1 client', '5 reports / month', 'PDF export', 'Email support'],
                cta: 'Start free',
                highlighted: false,
              },
              {
                name: 'Pro',
                price: '$49',
                period: '/month',
                features: [
                  'Unlimited clients',
                  'Unlimited reports',
                  'Scheduled delivery',
                  'White-label branding',
                  'Priority support',
                ],
                cta: 'Start free trial',
                highlighted: true,
              },
              {
                name: 'Agency',
                price: '$99',
                period: '/month',
                features: [
                  'Everything in Pro',
                  'Team members',
                  'Custom domain',
                  'API access',
                  'Dedicated support',
                ],
                cta: 'Contact sales',
                highlighted: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border transition ${
                  plan.highlighted
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20 scale-[1.02]'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <h3 className="font-semibold text-lg">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                  <span className={plan.highlighted ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'}>
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2
                        size={16}
                        className={plan.highlighted ? 'text-indigo-200' : 'text-indigo-600 dark:text-indigo-400'}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`mt-8 block text-center py-3 rounded-xl font-medium transition ${
                    plan.highlighted
                      ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to stop building reports manually?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Join agencies that save 10+ hours every month with Reportly.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 mt-8 bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
          >
            Get started for free
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-white" size={14} />
            </div>
            <span className="font-bold">Reportly</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} Reportly. Built for agencies.
          </p>
        </div>
      </footer>
    </div>
  );
}