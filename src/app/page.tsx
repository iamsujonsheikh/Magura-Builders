import { Hero } from "@/components/Hero";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { LoanInterest } from "@/components/LoanInterest";
import { ProjectMission } from "@/components/ProjectMission";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { OnGoingProjects } from "@/components/OnGoingProjects";
import { BookingProcess } from "@/components/BookingProcess";
import { ProjectOverview } from "@/components/ProjectOverview";
import { FlatUnits } from "@/components/FlatUnits";
import { BookingStatus } from "@/components/BookingStatus";
import { BuyingGuide } from "@/components/BuyingGuide";

// HOME PAGE
const Home = () => {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />
      <ProjectMission />
      <OnGoingProjects />
      <BeforeAfterSlider />
      <ProjectOverview />
      <FlatUnits />
      <BookingStatus />
      <LoanInterest />
      <BookingProcess />
      <BuyingGuide />
      <Faq />
      <Contact />
    </div>
  );
};

export default Home;