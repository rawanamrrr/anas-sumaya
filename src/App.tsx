import { Intro } from "@/sections/Intro";
import { MusicButton } from "@/components/MusicButton";
import { SilkBackdrop } from "@/components/SilkBackdrop";
import { SilkDivider } from "@/components/SilkDivider";
import { Hero } from "@/sections/Hero";
import { Countdown } from "@/sections/Countdown";
import { Location } from "@/sections/Location";
import { Notes } from "@/sections/Notes";
import { Rsvp } from "@/sections/Rsvp";
import { Footer } from "@/sections/Footer";

export const App = () => (
  <>
    <Intro />
    <MusicButton />
    <main className="overflow-x-clip bg-silk text-[17px] leading-relaxed text-espresso md:text-[19px]">
      <Hero />
      <Countdown />
      <Location />
      <SilkBackdrop>
        <Notes />
        <SilkDivider />
        <Rsvp />
      </SilkBackdrop>
    </main>
    <Footer />
  </>
);
