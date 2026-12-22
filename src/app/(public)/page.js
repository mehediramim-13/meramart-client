import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import SpecialOffers from "@/components/home/SpecialOffers";
import WhyChoose from "@/components/home/WhyChoose";
import HowItWorks from "@/components/home/HowItWorks";
import PopularCategories from "@/components/home/PopularCategories";

export const metadata = {
  title: "MeraMart — Fresh Local Groceries Delivered Fast",
  description:
    "Order fresh vegetables, fruits, dairy, and pantry essentials from trusted neighbourhood stores on MeraMart.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <SpecialOffers />
      <WhyChoose />
      <HowItWorks />
      <PopularCategories />
    </>
  );
}
