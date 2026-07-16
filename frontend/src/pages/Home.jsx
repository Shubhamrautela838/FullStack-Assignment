import React from "react";
import Navbar from '../components/Header/Navbar'
import Grid from '../components/Grid'
import GridText from '../components/GridText'
import SecondSection from '../components/Animation/SecondSection'
import AboutSection from '../components/AboutSection'
import Services from '../components/Services/Services'
import Award from '../components/Award/Award'
import CaseStudies from '../components/Casestudies/CaseStudies'
import BuiltForAI from '../components/BuildforAi/BuiltForAi'
import Portfolio from '../components/Portfolio/Portfolio'
import Testimonials from '../components/Testimonials/Testimonials'
import Scoreboard from '../components/Scoreboard/Scoreboard'
import WhyChooseUs from '../components/Whychooseus/Whychooseus'
import HallOfFame from '../components/Halloffame/HallOfFame'
import Footer from '../components/Footer/Footer'









const Home = () => {
  return (
   <div className="flex flex-col ">
       
        <Navbar />
   
        <SecondSection/>
        <AboutSection/>
        <Services/>
        <Award/>
        <CaseStudies/>
        <BuiltForAI/>
        <Portfolio/>
        <HallOfFame/>
        <Scoreboard/>
        <WhyChooseUs/>
        <Testimonials/>
        <Footer/>
      

       
       
        
        
       </div>
  );
};

export default Home;