import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Clock,
  Cog,
  Database,
  DollarSign,
  Factory,
  LineChart,
  MessageSquare,
  Play,
  Shield,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Factory className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">Twintivo</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-slate-600 hover:text-slate-900 transition-colors">Problem</a>
            <a href="#solution" className="text-slate-600 hover:text-slate-900 transition-colors">Solution</a>
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#results" className="text-slate-600 hover:text-slate-900 transition-colors">Results</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#demo" className="hidden sm:block text-slate-600 hover:text-slate-900 transition-colors">
              Login
            </a>
            <a
              href="#demo"
              className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Get Demo
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            AI-Powered Manufacturing Intelligence
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Stop Losing{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-emerald-500">
              $500K+ Annually
            </span>{" "}
            to Preventable Defects
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Twintivo predicts quality defects before they happen and finds root causes in hours—not weeks.
            See ROI within 90 days.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            >
              Calculate Your Savings
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#solution"
              className="inline-flex items-center justify-center gap-2 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              <Play className="w-5 h-5" />
              Watch Demo
            </a>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: "$500K+", label: "Annual Savings", icon: DollarSign },
            { value: "90 Days", label: "Time to ROI", icon: Clock },
            { value: "95%", label: "Prediction Accuracy", icon: Target },
            { value: "50x", label: "Faster Root Cause", icon: Zap },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-sky-100 rounded-xl mb-3">
                <stat.icon className="w-6 h-6 text-sky-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Reactive Quality Control",
      description: "Defects detected post-production, after damage is done. Average cost per quality escape: $10,000-$100,000.",
      stat: "$800K",
      statLabel: "in chargebacks annually",
    },
    {
      icon: Clock,
      title: "Root Cause Blindness",
      description: "Takes 2-6 weeks to identify why defects occur. Engineers correlate data manually across systems.",
      stat: "14-45",
      statLabel: "days per incident",
    },
    {
      icon: Database,
      title: "Siloed Data",
      description: "Equipment, quality, and process data don't talk to each other. Only 23% of manufacturing data is analyzed.",
      stat: "77%",
      statLabel: "of data goes unused",
    },
    {
      icon: Brain,
      title: "Tribal Knowledge",
      description: "Best operators 'just know' when something's wrong. Critical insights leave when employees retire.",
      stat: "5-10%",
      statLabel: "yield loss industry average",
    },
  ];

  return (
    <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            The Hidden Cost of Quality Issues
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            68% of manufacturers say quality issues are their top operational challenge. Here&apos;s why.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-sky-500/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <problem.icon className="w-6 h-6 text-red-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{problem.title}</h3>
                  <p className="text-slate-400 mb-4">{problem.description}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-red-400">{problem.stat}</span>
                    <span className="text-slate-500">{problem.statLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-16 bg-gradient-to-r from-sky-500/10 to-emerald-500/10 border border-sky-500/20 rounded-2xl p-8 text-center">
          <MessageSquare className="w-10 h-10 text-sky-400 mx-auto mb-4" />
          <blockquote className="text-2xl text-white font-medium mb-4">
            &quot;We&apos;re drowning in data but starving for insights.&quot;
          </blockquote>
          <p className="text-slate-400">— Every VP of Operations, probably</p>
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section id="solution" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Brain className="w-4 h-4" />
              AI-Native Platform
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Predict Defects. Find Root Causes. Save Millions.
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Twintivo connects to your existing equipment and systems, correlates 100+ process variables in real-time,
              and alerts your team 15-60 minutes before defects occur.
            </p>

            <div className="space-y-4">
              {[
                "Real-time anomaly detection across all production lines",
                "Root cause analysis in hours, not weeks",
                "Natural language queries: 'Why did Line 3 yield drop?'",
                "Prescriptive recommendations, not just alerts",
                "Zero production disruption during implementation",
              ].map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="bg-slate-900 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              {/* Mock Dashboard */}
              <div className="space-y-4">
                <div className="bg-slate-800 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-slate-400 text-sm">Production Line 3</span>
                    <span className="text-emerald-400 text-sm font-medium">98.2% Yield</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full w-[98%] bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full" />
                  </div>
                </div>

                <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                    <div>
                      <p className="text-amber-200 font-medium">Predictive Alert</p>
                      <p className="text-amber-300/70 text-sm">Temperature drift detected. Defect likely in 23 min.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "OEE", value: "87.3%" },
                    { label: "Scrap Rate", value: "1.2%" },
                    { label: "Uptime", value: "99.1%" },
                  ].map((metric) => (
                    <div key={metric.label} className="bg-slate-800 rounded-xl p-3 text-center">
                      <p className="text-slate-400 text-xs mb-1">{metric.label}</p>
                      <p className="text-white font-semibold">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3 animate-float">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium text-slate-900">+$127K saved this month</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Real-Time Detection",
      description: "< 5 second latency from sensor to insight. Catch anomalies as they develop, not after.",
    },
    {
      icon: Cog,
      title: "Seamless Integration",
      description: "Pre-built connectors for PLCs, SCADA, MES, and ERP. OPC-UA, MQTT, REST APIs supported.",
    },
    {
      icon: Brain,
      title: "AI Root Cause",
      description: "Automated correlation across 100+ variables. Find the 'why' in hours instead of weeks.",
    },
    {
      icon: MessageSquare,
      title: "Natural Language",
      description: "Ask questions in plain English. 'Why did yield drop on Line 3 yesterday?'",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 Type II, ISO 27001 certified. On-premise or hybrid deployment options.",
    },
    {
      icon: LineChart,
      title: "Compliance Auto-Docs",
      description: "Automatic documentation generation for audits. Stay compliant without the paperwork.",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Everything You Need to Eliminate Quality Losses
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Purpose-built for manufacturing. No ML expertise required.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-slate-100"
            >
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-sky-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultsSection() {
  return (
    <section id="results" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Proven Results, Real Savings
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            See how manufacturers are transforming their operations with Twintivo.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              metric: "$1.2M",
              label: "Annual savings per production line",
              description: "Reduced yield loss from 8% to under 2%",
            },
            {
              metric: "50x",
              label: "Faster root cause analysis",
              description: "From 3 weeks average to under 4 hours",
            },
            {
              metric: "89%",
              label: "Reduction in quality escapes",
              description: "Catch defects before they ship to customers",
            },
          ].map((result) => (
            <div key={result.label} className="text-center p-8 bg-gradient-to-br from-sky-50 to-emerald-50 rounded-2xl">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-emerald-500 mb-2">
                {result.metric}
              </div>
              <div className="text-lg font-semibold text-slate-900 mb-2">{result.label}</div>
              <div className="text-slate-600">{result.description}</div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-slate-900 rounded-2xl p-8 overflow-x-auto">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Why Twintivo vs. Alternatives</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-4 px-4 text-slate-400 font-medium">Approach</th>
                <th className="text-center py-4 px-4 text-slate-400 font-medium">Time to Value</th>
                <th className="text-center py-4 px-4 text-slate-400 font-medium">ML Expertise</th>
                <th className="text-center py-4 px-4 text-slate-400 font-medium">Scalability</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800 bg-sky-500/10">
                <td className="py-4 px-4 text-white font-semibold">Twintivo</td>
                <td className="py-4 px-4 text-center text-emerald-400">90 days</td>
                <td className="py-4 px-4 text-center text-emerald-400">Not required</td>
                <td className="py-4 px-4 text-center text-emerald-400">Multi-plant</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-4 px-4 text-slate-300">DIY Data Science</td>
                <td className="py-4 px-4 text-center text-red-400">12-18 months</td>
                <td className="py-4 px-4 text-center text-red-400">Required</td>
                <td className="py-4 px-4 text-center text-yellow-400">Limited</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-4 px-4 text-slate-300">Legacy MES Vendors</td>
                <td className="py-4 px-4 text-center text-yellow-400">6-12 months</td>
                <td className="py-4 px-4 text-center text-yellow-400">Some</td>
                <td className="py-4 px-4 text-center text-emerald-400">Multi-plant</td>
              </tr>
              <tr>
                <td className="py-4 px-4 text-slate-300">Consultants</td>
                <td className="py-4 px-4 text-center text-yellow-400">Varies</td>
                <td className="py-4 px-4 text-center text-red-400">Dependent</td>
                <td className="py-4 px-4 text-center text-red-400">Doesn&apos;t scale</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Connect",
      description: "We integrate with your existing PLCs, SCADA, MES, and ERP systems. No rip-and-replace required.",
      duration: "Week 1-2",
    },
    {
      number: "02",
      title: "Learn",
      description: "Our AI analyzes your historical data, learns your processes, and establishes baseline patterns.",
      duration: "Week 2-4",
    },
    {
      number: "03",
      title: "Pilot",
      description: "Deploy on a single line to prove value. Track defect predictions and root cause analysis.",
      duration: "Week 4-8",
    },
    {
      number: "04",
      title: "Scale",
      description: "Roll out plant-wide with documented ROI. Expand to additional facilities.",
      duration: "Week 8-12",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            From Zero to ROI in 90 Days
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Our pilot-first approach proves value before you scale. Minimal risk, maximum impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-sky-500 to-transparent z-0" />
              )}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative z-10">
                <div className="text-5xl font-bold text-sky-100 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 mb-4">{step.description}</p>
                <div className="inline-flex items-center gap-2 text-sm text-sky-600 font-medium">
                  <Clock className="w-4 h-4" />
                  {step.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Enterprise-Grade Security & Compliance</h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {[
            { label: "SOC 2 Type II", icon: Shield },
            { label: "ISO 27001", icon: Shield },
            { label: "99.9% Uptime SLA", icon: BarChart3 },
            { label: "On-Premise Option", icon: Database },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-3 text-slate-600">
              <badge.icon className="w-6 h-6 text-slate-400" />
              <span className="font-medium">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-sky-600 to-emerald-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          Ready to Stop Losing $500K+ to Preventable Defects?
        </h2>
        <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
          Get a personalized ROI analysis and see how much Twintivo can save your plant.
          No commitment, no pressure—just data.
        </p>

        {/* Lead Form */}
        <div className="bg-white rounded-2xl p-8 max-w-lg mx-auto shadow-2xl">
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <input
              type="email"
              placeholder="Work Email"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <input
              type="text"
              placeholder="Company"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-600">
              <option value="">Annual Revenue</option>
              <option value="50-100m">$50M - $100M</option>
              <option value="100-500m">$100M - $500M</option>
              <option value="500m-1b">$500M - $1B</option>
              <option value="1b+">$1B+</option>
            </select>
            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Get My ROI Analysis
            </button>
            <p className="text-xs text-slate-500">
              By submitting, you agree to our privacy policy. We&apos;ll never share your data.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Factory className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Twintivo</span>
          </div>
          <div className="flex items-center gap-8 text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-slate-500 text-sm">
            &copy; 2024 Twintivo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <ResultsSection />
      <HowItWorksSection />
      <TrustSection />
      <CTASection />
      <Footer />
    </main>
  );
}
