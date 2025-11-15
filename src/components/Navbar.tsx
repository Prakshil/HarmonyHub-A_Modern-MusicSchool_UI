"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "../utils/cn";
import Link from "next/link";
import courseData from "../data/music.courses.json";
 
function Navbar({ className }: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    
    // Get featured courses for the dropdown
    const featuredCourses = courseData.courses.filter(course => course.isFeatured).slice(0, 4);
    
  return (
    <div
    className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
        <Menu setActive={setActive}>
            <Link href={"/"}>
            <MenuItem setActive={setActive} active={active} item="Home">
            
            </MenuItem>
            </Link>
            <MenuItem
            setActive={setActive} active={active} item="Our Courses"
            >
               <div className="flex flex-col space-y-4 text-sm">
               <HoveredLink href="/Courses">All Courses</HoveredLink>
               {featuredCourses.map((course) => (
                 <HoveredLink key={course.id} href={`/Courses/${course.slug}`}>
                   {course.title}
                 </HoveredLink>
               ))}
               </div>
            </MenuItem>
            <Link href={"/Contact"}>
            <MenuItem setActive={setActive} active={active} item="Contact Us">
            
            </MenuItem>
            </Link>
        </Menu>
    </div>
  )
}

export default Navbar;


