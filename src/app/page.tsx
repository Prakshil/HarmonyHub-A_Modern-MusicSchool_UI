import { HeroSectionpage } from "@/components/HeroSection";
import Image from "next/image";
import FeaturedCourses from "@/components/Featuredcourses";
import WhyChooseUs from "@/components/Whychooseus";
import Testimonials from "@/components/Testimonials";
import UpcomingWebinars from "@/components/Webinars";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black antialiased">
      <HeroSectionpage />
      <FeaturedCourses />
      <WhyChooseUs />
      <Testimonials />
      <UpcomingWebinars />
      <Instructors />
      <Footer />
    </div>
  );
}
