import baby from "@/assets/relief/baby.webp";
import camera from "@/assets/relief/camera.webp";

const NOTES = [
  {
    image: baby,
    width: 540,
    height: 529,
    size: "w-[156px] md:w-[190px]",
    wish: "نتمنى لأطفالكم ليلة هانئة",
    rule: "يمنع اصطحاب الأطفال",
  },
  {
    image: camera,
    width: 540,
    height: 450,
    size: "w-[118px] md:w-[146px]",
    wish: "خلّوا اللحظة في القلب",
    rule: "يمنع التصوير بكافة أنواعه",
  },
];

export const Notes = () => (
  <section className="overflow-hidden px-7 pb-10 pt-11 text-center font-messiri text-hero-ink md:pb-14 md:pt-16">
    <h2 className="font-amiri text-[34px] font-normal leading-normal md:text-[46px]">ملاحظات صغيرة</h2>

    <div className="mx-auto mt-[22px] grid max-w-[430px] gap-[22px] md:mt-9 md:max-w-[860px] md:grid-cols-2 md:gap-8">
      {NOTES.map(({ image, width, height, size, wish, rule }) => (
        <div key={rule} className="glass-card flex flex-col items-center px-3 pb-[26px] pt-5 md:pb-9 md:pt-8">
          <div className="flex flex-1 items-center">
            <img src={image} alt="" width={width} height={height} draggable={false} className={`glass-relief h-auto select-none ${size}`} />
          </div>
          <p className="mt-1.5 font-ruqaa text-[clamp(27px,7.9vw,33px)] leading-[1.4] md:text-[34px]">{wish}</p>
          <p className="mt-0.5 text-[16px] leading-[1.8] md:text-[18px]">{rule}</p>
        </div>
      ))}
    </div>
  </section>
);
