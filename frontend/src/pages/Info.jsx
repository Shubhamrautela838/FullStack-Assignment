import React from 'react'
import Navbar from '../components/Header/Navbar';
import HeroSection from "../components1/HeroSection/HeroSection";


import VirtualExperience from "../components1/VirtualExperienc/VirtualExperience";
import QuantifiableImpact from "../components1/Quantity/QuantifiableImpact";
import ProjectEcosystem from "../components1/ProjectEcosystem/ProjectEcosystem";

import TransitionSection from "../components1/Transition/TransitionSection";
import EngineTechnologySection from "../components1/Engine/EngineTechnologySection";
import Footer from '../components/Footer/Footer';
import JourneySection from '../components1/Journey/JourneySection';
const Info = () => {
  return (
    <div className="flex flex-col ">
          
           <Navbar />
      
          
          
           <HeroSection/>
          <TransitionSection/>
           <QuantifiableImpact/>
           <ProjectEcosystem/>
          <VirtualExperience/>
          <JourneySection/>
          
         
          
         
          
          <EngineTechnologySection/>
           <Footer/>
   
          
          
           
           
          </div>
  )
}

export default Info
