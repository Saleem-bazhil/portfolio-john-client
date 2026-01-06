import Image from "next/image";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Service from "@/components/Service";
import Profile from "@/components/Profile";
import Contact from "@/components/Contact";
export default function Home() {
  return (
    <>
         <Hero/>
      <About/>
      <Service/>
      <Profile/>
      <Contact/>
    </>

 
  );
}
