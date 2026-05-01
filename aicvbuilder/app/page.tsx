import Image from "next/image"
import logo from "@/public/assets/logo.png"
import resumePreview from "@/public/assets/resume-preview.jpg"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, FileText, Star, Zap, Check, Sparkles } from "lucide-react"
import TestimonialsCarousel from "@/components/TestimonialsCarousel"
import Navbar from "@/components/Navbar"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl relative">
            <div className="text-center max-w-5xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card mb-8">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-muted-foreground">AI-Powered Resume Builder</span>
              </div>

              {/* Main heading with elegant typography */}
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-8 text-balance">
                Craft resumes that
                <br />
                <span className="italic">open doors</span>
              </h1>

              {/* Subheading */}
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
                Transform your career story into a compelling narrative with our AI-powered platform. Professional, ATS-optimized, and uniquely yours.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button asChild size="lg" className="bg-foreground hover:bg-foreground/90 text-background px-8 py-6 text-lg rounded-full">
                  <Link href="/resumes" className="flex items-center gap-2">
                    Start Creating
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="px-8 py-6 text-lg rounded-full text-muted-foreground hover:text-foreground">
                  <Link href="#pricing">
                    View Pricing
                  </Link>
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="mt-20 relative max-w-4xl mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 via-transparent to-accent/20 rounded-3xl blur-3xl opacity-50" />
              <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2">resume-preview.pdf</span>
                </div>
                <Image
                  src={resumePreview || "/placeholder.svg"}
                  alt="Professional Resume Preview"
                  width={900}
                  height={600}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-px h-8 bg-border" />
          </div>
        </section>

        {/* Stats Section */}
        <section id="stats" className="py-24 border-y border-border">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-display font-medium text-foreground mb-2">397</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-display font-medium text-foreground mb-2">906</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">Resumes Created</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-display font-medium text-foreground mb-2">4.85</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">User Rating</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-display font-medium text-foreground mb-2">89%</div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
              <div>
                <span className="text-sm uppercase tracking-widest text-accent font-medium mb-4 block">Why Choose Us</span>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6">
                  Intelligence meets elegance
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our AI-powered platform combines cutting-edge technology with sophisticated design principles to create resumes that stand out.
                </p>
              </div>
              <div className="relative">
                <Image
                  src={logo || "/placeholder.svg"}
                  alt="AICVBuilder"
                  width={300}
                  height={300}
                  className="mx-auto opacity-90"
                />
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden">
              <div className="bg-card p-10 hover:bg-muted/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-medium mb-3">AI-Powered Content</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI analyzes your experience and suggests optimized content that passes ATS systems with ease.
                </p>
              </div>

              <div className="bg-card p-10 hover:bg-muted/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-medium mb-3">Professional Templates</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Choose from beautifully designed templates crafted by industry experts to make you stand out.
                </p>
              </div>

              <div className="bg-card p-10 hover:bg-muted/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <Star className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-medium mb-3">Instant Download</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Download your resume in multiple formats and start applying to your dream jobs immediately.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-32 bg-muted/30">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-widest text-accent font-medium mb-4 block">Testimonials</span>
              <h2 className="font-display text-4xl md:text-5xl font-medium">
                Trusted by professionals
              </h2>
            </div>

            <TestimonialsCarousel />
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-widest text-accent font-medium mb-4 block">Pricing</span>
              <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
                Simple, transparent pricing
              </h2>
              <p className="text-lg text-muted-foreground">
                Start free, upgrade when you need more features
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Plan */}
              <div className="bg-card border border-border rounded-2xl p-8 flex flex-col">
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-2">Free</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-medium">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Perfect to get started</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Up to 3 Resumes</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Basic AI suggestions</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>PDF download</span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full rounded-full py-6">
                  <Link href="/resumes">Get Started</Link>
                </Button>
              </div>

              {/* Premium Plan */}
              <div className="bg-foreground text-background rounded-2xl p-8 flex flex-col relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-2">Premium</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-medium">$0</span>
                    <span className="text-background/60">/month</span>
                  </div>
                  <p className="text-sm text-background/60 mt-2">Limited time offer</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Up to 6 Resumes</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Advanced AI optimization</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>All export formats</span>
                  </li>
                </ul>
                <Button asChild className="w-full rounded-full py-6 bg-background text-foreground hover:bg-background/90">
                  <Link href="/upgrade">Upgrade Now</Link>
                </Button>
              </div>

              {/* Premium Plus Plan */}
              <div className="bg-card border border-border rounded-2xl p-8 flex flex-col">
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-2">Premium Plus</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-medium">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Limited time offer</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Everything in Premium</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Unlimited Resumes</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full rounded-full py-6">
                  <Link href="/upgrade-plus">Get Premium Plus</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 border-t border-border">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-4xl text-center">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-8">
              Ready to transform
              <br />
              <span className="italic">your career?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Join thousands of professionals who have already elevated their job search with AICVBuilder.
            </p>
            <Button asChild size="lg" className="bg-foreground hover:bg-foreground/90 text-background px-10 py-7 text-lg rounded-full">
              <Link href="/resumes" className="flex items-center gap-3">
                Start Building Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <Image
                  src={logo || "/placeholder.svg"}
                  alt="AICVBuilder"
                  width={32}
                  height={32}
                />
                <span className="font-medium">AICVBuilder</span>
              </div>
              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <Link href="/tos" className="hover:text-foreground transition-colors">Terms of Service</Link>
                <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
                <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
              </div>
              <div className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} AICVBuilder. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
