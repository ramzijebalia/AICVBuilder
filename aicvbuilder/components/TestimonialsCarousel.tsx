'use client'

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer",
    company: "Google",
    initials: "SJ",
    quote: "AICVBuilder helped me create a standout resume that got me interviews at top tech companies. The AI suggestions were incredibly helpful and saved me hours of work!",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Meta",
    initials: "MC",
    quote: "The professional templates and AI optimization helped me land my dream job. The ATS-optimization feature was a game-changer for my applications.",
  },
  {
    name: "Emily Rodriguez",
    role: "Product Designer",
    company: "Apple",
    initials: "ER",
    quote: "I was skeptical at first, but the AI suggestions were spot-on. Got multiple job offers within weeks of updating my resume with this tool!",
  },
  {
    name: "David Kim",
    role: "Data Scientist",
    company: "Amazon",
    initials: "DK",
    quote: "The AI-powered content suggestions helped me highlight my achievements in a way I never thought possible. Highly recommend for any job seeker.",
  },
  {
    name: "Sophia Patel",
    role: "UX Researcher",
    company: "Microsoft",
    initials: "SP",
    quote: "The templates are beautiful and the AI suggestions are incredibly smart. This tool made the resume-building process actually enjoyable!",
  }
]

export default function TestimonialsCarousel() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const goToPrev = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Navigation Arrows */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 hidden md:block">
        <Button
          variant="outline"
          size="icon"
          onClick={goToPrev}
          className="rounded-full w-10 h-10"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 hidden md:block">
        <Button
          variant="outline"
          size="icon"
          onClick={goToNext}
          className="rounded-full w-10 h-10"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="w-full flex-shrink-0 px-4">
              <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
                {/* Quote Icon */}
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5 text-primary" />
                </div>

                {/* Quote Text */}
                <blockquote className="text-lg md:text-xl leading-relaxed mb-8 text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">{testimonial.initials}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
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
      <div className="flex justify-center mt-8 gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTestimonial(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentTestimonial === index 
                ? 'bg-primary w-8' 
                : 'bg-border hover:bg-muted-foreground w-2'
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
