import React from "react";
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import AboutUsSection from "./components/AboutUsSection";
import MissionValuesSection from "./components/MissionValuesSection";
import CredibilitySection from "./components/CredibilitySection";
import CallToActionSection from "./components/CallToActionSection";

const App = () => {
    return ( 
    <div className="">
        <Navbar />
    <div className="min-h-screen bg-gradient-to-b from-[#305f95] to white flex flex-col bg-white text-black-700 app">
        <HeroSection />
    </div>
        <AboutUsSection />
        <WhyChooseUsSection />
        <MissionValuesSection />
        <CredibilitySection />
        <CallToActionSection />
        <Footer />
    </div>
    );
};
// Gradient start color #305f95
export default App;