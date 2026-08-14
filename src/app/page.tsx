import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Specifications } from "@/components/Specifications";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { BookingStatus } from "@/components/Bookingstatus";
import { FlatUnits } from "@/components/Flatunits";
import { LoanInterest } from "@/components/LoanInterest";
import { ProjectMission } from "@/components/ProjectMission";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { OnGoingProjects } from "@/components/OnGoingProjects";

// HOME PAGE
const Home = () => {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />
      <Features />
      <ProjectMission />
      <OnGoingProjects />
      <BeforeAfterSlider />
      <LoanInterest />
      <FlatUnits />
      <BookingStatus />
      <Specifications />
      <Faq />
      <Contact />
    </div>
  );
};

export default Home;