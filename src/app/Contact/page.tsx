'use client';

import React, { FormEvent, useState } from 'react';
import { BackgroundBeams } from '@/components/ui/background-beams';

function MusicSchoolContactUs() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Submitted:', { name, email, message });
    // Reset form after submission
    setName('');
    setEmail('');
    setMessage('');
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  return (
    <div className="min-h-screen bg-black py-16 md:py-24 pt-32 md:pt-36 relative overflow-hidden">
      <BackgroundBeams className="absolute top-0 left-0 w-full h-full z-0" />
      
      <div className="max-w-2xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white leading-tight">
            Contact Us
          </h1>
          <p className="text-neutral-400 max-w-lg mx-auto text-base md:text-lg font-sans leading-relaxed">
            We&apos;re here to help with any questions about our courses,
            programs, or events. Reach out and let us know how we can assist you
            in your musical journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mt-8">
          <div>
            <label htmlFor="name" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans transition-all duration-300"
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans transition-all duration-300"
              required
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your musical journey or ask us anything..."
              className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans resize-none transition-all duration-300"
              rows={6}
              required
            ></textarea>
          </div>
          
          <button
            type="submit"
            className="w-full px-8 py-4 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-sans font-semibold text-base hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black"
          >
            Send Message
          </button>
        </form>

        <div className="mt-16 pt-12 border-t border-neutral-900">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-lg font-heading font-bold text-white mb-3">Email</h3>
              <a href="mailto:info@musicschool.com" className="text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300">
                info@musicschool.com
              </a>
            </div>
            <div>
              <h3 className="text-lg font-heading font-bold text-white mb-3">Phone</h3>
              <a href="tel:+1234567890" className="text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300">
                (123) 456-7890
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MusicSchoolContactUs;