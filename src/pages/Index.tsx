import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutUs from "@/components/AboutUs";
import Academics from "@/components/Academics";
import Admissions from "@/components/Admissions";
import NewsSection from "@/components/NewsSection";
import AdmissionModal from "@/components/AdmissionModal";
import Footer from "@/components/Footer";

import { Suspense, lazy } from "react";

// Lazy load heavy sections
const Placements = lazy(() => import("@/components/Placements"));
const Research = lazy(() => import("@/components/Research"));
const CampusLife = lazy(() => import("@/components/CampusLife"));
const EOffice = lazy(() => import("@/components/EOffice"));
const Career = lazy(() => import("@/components/Career"));

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutUs />
      <Academics />
      <Admissions />

      {/* Load big sections only when needed */}
      <Suspense fallback={<div className="text-center py-10">Loading sections...</div>}>
        <Placements />
        <Research />
        <CampusLife />
        <EOffice />
        <Career />
      </Suspense>

      <NewsSection />
      <AdmissionModal />
      <Footer />
    </div>
  );
};

export default Index;
