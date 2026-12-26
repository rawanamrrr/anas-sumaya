import hotel from "@/assets/venue-hotel.webp";
import { Num } from "@/components/Num";
import { Ruqaa } from "@/components/Ruqaa";
import { DATE_TEXT, MAP_URL, VENUE } from "@/lib/event";

export const Location = () => (
  <section className="overflow-hidden bg-[#fef6e7] px-4 pb-14 pt-16 text-center font-messiri text-hero-ink md:pb-20 md:pt-24">
    <h2 className="font-amiri text-[25px] font-normal leading-[1.5] text-hero-soft md:text-[34px]">موقع الحفل</h2>
    <p className="whitespace-nowrap font-ruqaa text-[37px] leading-[1.45] md:text-[54px]"><Ruqaa>{VENUE}</Ruqaa></p>
    <p className="mt-2 text-[17px] leading-[1.8] text-[#7b5846] md:text-[21px]">
      السبت <Num>{DATE_TEXT}</Num>، الساعة <Num>٧</Num> مساءً
    </p>
    {/* cut-out picture, kept small with air around it */}
    <div className="mx-auto mt-7 w-[86%] max-w-[330px] md:mt-9 md:max-w-[580px]">
      <img
        src={hotel}
        alt="فندق بوليفارد: المدخل والنخل وحوض الماء مضاءة مساءً"
        width={1446}
        height={936}
        loading="lazy"
        draggable={false}
        className="pointer-events-none venue-picture block h-auto w-full select-none"
      />
    </div>
    <a
      href={MAP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-7 inline-block border border-hero-gold p-[3px] text-[16px] font-medium transition-colors hover:bg-white/50 md:mt-9 md:text-[19px]"
    >
      <span className="block border border-hero-gold/40 px-[30px] py-[9px] leading-[1.6]">افتح الخريطة</span>
    </a>
  </section>
);
