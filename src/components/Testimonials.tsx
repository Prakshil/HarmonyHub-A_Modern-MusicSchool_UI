'use client'
import { cn } from "@/utils/cn";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const musicSchoolTestimonials = [
    {
      quote:
        'Joining the music school transformed my understanding of music and helped me to truly discover my own sound. The instructors are world-class!',
      name: 'Alex Johnson',
      title: 'Guitar Student',
    },
    {
      quote:
        "The community and support at this school are unmatched. I've grown not just as a pianist, but also as a performer, thanks to their comprehensive approach.",
      name: 'Samantha Lee',
      title: 'Piano Student',
    },
    {
      quote:
        "This school offered me the tools and confidence to take my singing to the next level. I'm endlessly grateful for the personalized coaching.",
      name: 'Michael Chen',
      title: 'Vocal Student',
    },
    {
      quote:
        'As a violinist, finding the right mentor can be challenging, but this school matched me with a teacher who truly understands my goals and challenges.',
      name: 'Emily Taylor',
      title: 'Violin Student',
    },
    {
      quote:
        'The production courses here opened my eyes to the intricacies of music production. Highly recommend for any aspiring producers!',
      name: 'Chris Morales',
      title: 'Music Production Student',
    },
  ];

export default function Testimonials() {
  return (
    <section className="relative flex min-h-[50rem] w-full flex-col items-center justify-center overflow-hidden bg-black py-20 md:py-28">
      <div
        className={cn(
          "absolute inset-0 opacity-20",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      
      <div className="relative z-20 mb-16 text-center px-6 md:px-12">
        <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
          Testimonials
        </span>
        <h2 className="bg-gradient-to-b from-white via-neutral-100 to-neutral-400 bg-clip-text text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-transparent leading-tight mb-4">
          What Our Students Say
        </h2>
        <p className="max-w-2xl mx-auto text-base md:text-lg font-sans text-neutral-400 leading-relaxed">
          Real stories from musicians who transformed their passion into mastery
        </p>
      </div>
      
      <div className="relative z-20 w-full flex items-center justify-center">
        <InfiniteMovingCards
          className="mt-8 mx-auto"
          items={musicSchoolTestimonials}
          speed="slow"
        />
      </div>
    </section>
  );
}

    