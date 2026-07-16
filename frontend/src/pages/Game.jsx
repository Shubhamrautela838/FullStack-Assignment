import React from 'react'
import Navbar from '../components/Header/Navbar'
import ProjectOverview from '../components3/ProjectOverview/ProjectOverview'
import ProblemSolution from '../components3/ProblemSolution/ProblemSolution'
import StoryGallery from '../components3/StoryGallery/StoryGallery'
import EngineeredSection from '../components3/EngineeredSection/EngineeredSection'
import WorldShowcase from '../components3/WorldShowcase/WorldShowcase'
import Web3 from '../components3/Web3/Web3'
import TechStack from '../components3/TechStack/TechStack'
import Results from '../components3/Results/Results'
import FinalCTA from '../components3/FinalCTA/FinalCTA'
import Hero from '../components3/Hero/Hero'
import Test from '../components3/Test/Test'
import Footer from '../components/Footer/Footer';

const Game = () => {
  return (
    <div className="flex flex-col ">
      <Navbar/>
      <Hero/>
      <ProjectOverview/>
      <ProblemSolution/>
      <StoryGallery/>
      <EngineeredSection/>
      <WorldShowcase/>
      <Web3/>
      <TechStack/>
      
      <Results/>
      <Test/>
      <FinalCTA/>
      <Footer/>
   
      
      
    </div>
  )
}

export default Game
