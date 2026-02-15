import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import PasswordScreen from "@/components/PasswordScreen";
import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import BackgroundImageSection from "@/components/BackgroundImageSection";
import GallerySection from "@/components/GallerySection";
import LoveLetterSection from "@/components/LoveLetterSection";
import CounterSection from "@/components/CounterSection";
import ProposalPopup from "@/components/ProposalPopup";
import Footer from "@/components/Footer";
import MusicToggle from "@/components/MusicToggle";

const Index = () => {
  const [unlocked, setUnlocked] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence>
        {!unlocked && <PasswordScreen onUnlock={() => setUnlocked(true)} />}
      </AnimatePresence>

      {unlocked && (
        <>
          <FloatingHearts />
          <MusicToggle />
          <HeroSection onBegin={scrollToContent} />
          <div ref={contentRef}>
            <TimelineSection />
            <BackgroundImageSection />
            <GallerySection />
            <LoveLetterSection />
            <CounterSection />
            <ProposalPopup />
            <Footer />
          </div>
        </>
      )}
    </div>
  );
};

export default Index;
