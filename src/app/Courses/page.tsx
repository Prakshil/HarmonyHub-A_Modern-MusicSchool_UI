'use client'
import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import courseData from "@/data/music.courses.json";
import Link from "next/link";

function page() {
  return (
    <div className="min-h-screen bg-black py-16 md:py-24 pt-32 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
            All Courses
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 text-white leading-tight">
            Explore Our Courses
          </h1>
          <p className="text-base md:text-lg font-sans text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Discover {courseData.courses.length} comprehensive courses designed to elevate your musical skills
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-10">
          {courseData.courses.map((course, index) => (
            <CardContainer key={course.id || index} className="inter-var">
              <CardBody className="bg-neutral-900 relative group/card hover:shadow-2xl hover:shadow-teal-500/[0.1] border border-neutral-800 w-auto sm:w-[30rem] h-auto rounded-2xl p-6 transition-all duration-300 hover:border-teal-500/50">
                <CardItem
                  translateZ="50"
                  className="text-xl md:text-2xl font-heading font-bold text-white mb-3"
                >
                  {course.title}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-400 text-sm md:text-base font-sans max-w-sm mt-2 leading-relaxed mb-4"
                >
                  {course.description}
                </CardItem>
                <CardItem translateZ="100" className="w-full mt-4">
                  <Image
                    src={course.image}
                    height="1000"
                    width="1000"
                    className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl transition-transform duration-500 group-hover/card:scale-105"
                    alt={course.title}
                  />
                </CardItem>
                <div className="flex justify-between items-center mt-8">
                  <CardItem
                    translateZ={20}
                    as={Link}
                    href={`/Courses/${course.slug}`}
                    className="px-5 py-2.5 rounded-lg text-sm font-sans font-medium text-white hover:text-teal-400 transition-colors duration-300"
                  >
                    Learn More →
                  </CardItem>
                  <CardItem
                    translateZ={20}
                    as={Link}
                    href={`/Courses/${course.slug}/enroll`}
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-sans font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
                  >
                    Enroll Now
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </div>
  )
}

export default page