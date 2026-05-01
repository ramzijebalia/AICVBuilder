'use client'

import { useEffect, useState } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer",
    company: "Plum Inc",
    initials: "SJ",
    quote: "AICVBuilder helped me create a standout resume that got me interviews at top tech companies. The AI suggestions were incredibly helpful!",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Chen Cosmetic",
    initials: "MC",
    quote: "The professional templates and AI optimization helped me land my dream job. Worth every penny!",
  },
  {
    name: "Emily Rodriguez",
    role: "Product Designer",
    company: "Apy Inc",
    initials: "ER",
    quote: "I was skeptical at first, but the AI suggestions were spot-on. Got multiple job offers within weeks!",
  },
  {
    name: "David Kim",
    role: "Data Scientist",
    company: "Stride Inc",
    initials: "DK",
    quote: "The AI-powered content suggestions helped me highlight my achievements in a way I never thought possible.",
  },
  {
    name: "Sophia Patel",
    role: "UX Researcher",
    company: "Metakit",
    initials: "SP",
    quote: "The templates are beautiful and the AI suggestions are incredibly smart. Landed my dream job at Meta!",
  }
]

export default function TestimonialsCarousel() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="w-full flex-shrink-0 px-4">
              <div className="text-center">
                {/* Quote Icon */}
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-8">
                  <Quote className="w-5 h-5 text-accent" />
                </div>

                {/* Quote Text */}
                <blockquote className="text-2xl md:text-3xl font-display font-medium leading-relaxed mb-10 text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-lg font-medium text-foreground">{testimonial.initials}</span>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-12 gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTestimonial(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentTestimonial === index 
                ? 'bg-foreground w-8' 
                : 'bg-border hover:bg-muted-foreground w-2'
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
