import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { Counters } from "@/components/sections/Counters";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ReviewsSlider } from "@/components/sections/ReviewsSlider";
import { ReservationCTA } from "@/components/sections/ReservationCTA";

const Index = () => {
  return (
    <>
      <Hero />
      <TrustBar />
      <Counters />
      <FeaturedMenu />
      <WhyChooseUs />
      <ReviewsSlider />
      <ReservationCTA />
    </>
  );
};

export default Index;
