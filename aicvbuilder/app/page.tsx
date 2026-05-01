import Image from "next/image"
import logo from "@/public/assets/logo.png"
import resumePreview from "@/public/assets/resume-preview.jpg"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Check, Shield, Zap, FileText, Users, Award, ChevronRight } from "lucide-react"
import TestimonialsCarousel from "@/components/TestimonialsCarousel"
import Navbar from "@/components/Navbar"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-medium text-primary">AI-Powered Platform</span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6 text-foreground">
                  Build Your Career with{" "}
                  <span className="text-primary">Professional Resumes</span>
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                  Create ATS-optimized resumes in minutes with our intelligent AI assistant. Trusted by professionals at leading companies worldwide.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base">
                    <Link href="/resumes" className="flex items-center gap-2">
                      Start Building Free
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-12 text-base">
                    <Link href="#features">
                      Learn More
                    </Link>
                  </Button>
                </div>

                {/* Trust indicators */}
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>ATS-optimized</span>
                  </div>
                </div>
              </div>

              {/* Right Content - Resume Preview */}
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl blur-2xl" />
                <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-xl">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-destructive/60" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                      <div className="w-3 h-3 rounded-full bg-primary/60" />
                    </div>
                    <span className="text-xs text-muted-foreground ml-2">my-resume.pdf</span>
                  </div>
                  <Image
                    src={resumePreview}
                    alt="Professional Resume Preview"
                    width={600}
                    height={400}
                    className="w-full"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logos / Trust Bar */}
        <section className="py-12 border-y border-border bg-muted/30">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <p className="text-center text-sm text-muted-foreground mb-8">Trusted by professionals from leading companies</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              <div className="text-xl font-bold text-muted-foreground/50">Google</div>
              <div className="text-xl font-bold text-muted-foreground/50">Microsoft</div>
              <div className="text-xl font-bold text-muted-foreground/50">Amazon</div>
              <div className="text-xl font-bold text-muted-foreground/50">Meta</div>
              <div className="text-xl font-bold text-muted-foreground/50">Apple</div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">397+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">906+</div>
                <div className="text-sm text-muted-foreground">Resumes Created</div>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">4.9</div>
                <div className="text-sm text-muted-foreground">User Rating</div>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">89%</div>
                <div className="text-sm text-muted-foreground">Interview Success</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Features
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform combines AI technology with professional design to help you create winning resumes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI-Powered Writing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI analyzes your experience and generates compelling, ATS-optimized content tailored to your target role.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Professional Templates</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Choose from expertly designed templates that are proven to catch recruiters attention.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">ATS-Optimized</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every resume is optimized to pass Applicant Tracking Systems used by Fortune 500 companies.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert Guidance</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get real-time suggestions and tips from career experts as you build your resume.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Multiple Formats</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Download your resume in PDF, Word, or plain text format ready for any application.
                </p>
              </div>

              {/* Feature 6 - CTA Card */}
              <div className="bg-primary rounded-xl p-8 text-primary-foreground flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Ready to Get Started?</h3>
                  <p className="text-primary-foreground/80 leading-relaxed mb-6">
                    Join thousands of professionals who have landed their dream jobs.
                  </p>
                </div>
                <Button asChild variant="secondary" className="w-full">
                  <Link href="/resumes" className="flex items-center justify-center gap-2">
                    Create Your Resume
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Our Users Say
              </h2>
              <p className="text-lg text-muted-foreground">
                Real stories from professionals who landed their dream jobs
              </p>
            </div>

            <TestimonialsCarousel />
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Pricing
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-lg text-muted-foreground">
                Start free, upgrade when you need more
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Plan */}
              <div className="bg-card border border-border rounded-2xl p-8 flex flex-col">
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">Free</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Perfect for getting started</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Up to 3 resumes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Basic AI suggestions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>PDF download</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Standard templates</span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full h-12">
                  <Link href="/resumes">Get Started</Link>
                </Button>
              </div>

              {/* Premium Plan */}
              <div className="bg-card border-2 border-primary rounded-2xl p-8 flex flex-col relative shadow-lg">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full">
                    Most Popular
                  </span>
                </div>
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">Premium</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Limited time offer</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Up to 6 resumes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Advanced AI optimization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>All export formats</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Premium templates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Cover letter builder</span>
                  </li>
                </ul>
                <Button asChild className="w-full h-12 bg-primary hover:bg-primary/90">
                  <Link href="/upgrade">Upgrade Now</Link>
                </Button>
              </div>

              {/* Premium Plus Plan */}
              <div className="bg-card border border-border rounded-2xl p-8 flex flex-col">
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">Premium Plus</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Limited time offer</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Everything in Premium</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Unlimited resumes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Custom branding</span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full h-12">
                  <Link href="/upgrade-plus">Get Premium Plus</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-4xl">
            <div className="bg-primary rounded-3xl p-12 md:p-16 text-center text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Land Your Dream Job?
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                Join thousands of professionals who have transformed their careers with AICVBuilder.
              </p>
              <Button asChild size="lg" variant="secondary" className="h-12 px-8 text-base">
                <Link href="/resumes" className="flex items-center gap-2">
                  Start Building for Free
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-7xl">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div className="md:col-span-2">
                <Link href="/" className="flex items-center gap-3 mb-4">
                  <Image
                    src={logo}
                    alt="AICVBuilder"
                    width={32}
                    height={32}
                  />
                  <span className="font-semibold text-lg">AICVBuilder</span>
                </Link>
                <p className="text-muted-foreground max-w-sm">
                  Build professional, ATS-optimized resumes with the power of AI. Your next career move starts here.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="#features" className="hover:text-foreground transition-colors">Features</Link></li>
                  <li><Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                  <li><Link href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/tos" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
                  <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-foreground transition-colors">Contact</Link></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
              <div>&copy; {new Date().getFullYear()} AICVBuilder. All rights reserved.</div>
              <div className="flex items-center gap-6">
                <Link href="#" className="hover:text-foreground transition-colors">Twitter</Link>
                <Link href="#" className="hover:text-foreground transition-colors">LinkedIn</Link>
                <Link href="#" className="hover:text-foreground transition-colors">GitHub</Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
