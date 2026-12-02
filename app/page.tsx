import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import Featured from "@/components/sections/Featured";
import Why from "@/components/sections/Why";
import Story from "@/components/sections/Story";
import Spotlight from "@/components/sections/Spotlight";
import Reviews from "@/components/sections/Reviews";
import InstagramGrid from "@/components/sections/InstagramGrid";
import Newsletter from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <Why />
      <Story />
      <Spotlight />
      <Reviews />
      <InstagramGrid />
      <Newsletter />
    </>
  );
}
