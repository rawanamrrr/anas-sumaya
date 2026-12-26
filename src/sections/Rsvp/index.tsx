import { useEffect, useRef, useState } from "react";
import { Ruqaa } from "@/components/Ruqaa";
import envelopeClosed from "@/assets/envelope-closed.webp";
import envelopeOpen from "@/assets/envelope-open.webp";

const GENERIC_ERROR = "لم يصلنا ردّكم. تأكدوا من الاتصال بالإنترنت ثم أعيدوا الإرسال.";
const OPEN_MS = 700;

type Answer = "yes" | "no";

export type RsvpPayload = {
  name: string;
  attending: boolean;
  plusOne: boolean;
  message: string;
};

// Posts the RSVP to the server, which emails it to the couple (see server/rsvpHandler.js).
const sendRsvp = async (payload: RsvpPayload & { website: string }): Promise<void> => {
  const res = await fetch("/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {
    throw new Error(GENERIC_ERROR);
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || GENERIC_ERROR);
  }
};

const labelClass = "mb-2 block w-full text-[16px] font-medium leading-[1.7] md:text-[18px]";
const inputClass =
  "w-full rounded-none border border-[#b58a63]/45 bg-white/50 px-3.5 py-2.5 text-center text-[16px] leading-[1.7] text-hero-ink placeholder:text-[#846a58] transition-colors focus:border-hero-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-hero-gold";

const RadioOption = ({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: string;
}) => (
  <label
    className={`flex cursor-pointer items-center justify-center gap-[7px] whitespace-nowrap border px-1 py-2.5 text-[15px] leading-[1.7] transition-colors focus-within:ring-1 focus-within:ring-hero-gold md:text-[16px] ${
      checked ? "border-hero-gold bg-[#f5eadd]" : "border-[#b58a63]/35 bg-white/50 hover:border-hero-gold/70"
    }`}
  >
    <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
    <span className="flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full border border-hero-gold">
      <span className={`h-1.5 w-1.5 rounded-full bg-[#a0714f] transition-opacity ${checked ? "opacity-100" : "opacity-0"}`} />
    </span>
    {children}
  </label>
);

export const Rsvp = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<Answer>("yes");
  const [plusOne, setPlusOne] = useState<Answer>("no");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  // The letter's real height, so it can slide out smoothly and follow its content (error line, thank-you note).
  const letterRef = useRef<HTMLDivElement>(null);
  const [letterHeight, setLetterHeight] = useState(0);
  useEffect(() => {
    const letter = letterRef.current;
    if (!letter) return;
    const measure = () => setLetterHeight(letter.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(letter);
    return () => observer.disconnect();
  }, []);

  const coming = attending === "yes";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("اكتبوا الاسم الكريم أولًا.");
      return;
    }
    setError("");
    setSending(true);
    try {
      await sendRsvp({
        name: name.trim(),
        attending: coming,
        plusOne: coming && plusOne === "yes",
        message: message.trim(),
        website: honeypot,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : GENERIC_ERROR);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="overflow-hidden px-3.5 pb-14 pt-8 text-center font-messiri text-hero-ink md:pb-24 md:pt-12">
      <h2 className="font-amiri text-[38px] font-normal leading-[1.4] md:text-[52px]">تأكيد الحضور</h2>
      <p className="mt-1 text-[16px] leading-[1.75] md:text-[18px]">
        يسعدنا أن نعرف إن كنتم ستشاركوننا
        <br />
        فرحتنا، لنستعد لاستقبالكم
      </p>

      {/* The letter grows out of the envelope: it sits between the envelope's back and its front pocket. */}
      <div className={`rsvp-envelope ${open ? "is-open" : ""}`} style={{ "--open-ms": `${OPEN_MS}ms` } as React.CSSProperties}>
        <div aria-hidden="true" className="envelope-back">
          <img src={envelopeOpen} alt="" draggable={false} />
        </div>

        <div className="letter-slot" style={{ height: open ? letterHeight : 0 }}>
          <div ref={letterRef} className="letter">
            <div className="letter-edge">
              {done ? (
                <div role="status" className="pb-10 pt-12 md:pb-16 md:pt-20">
                  <p className="font-ruqaa text-[30px] leading-[1.5]">
                    <Ruqaa>{coming ? `شكرًا لكم، ${name.trim()}` : `شكرًا لإبلاغنا، ${name.trim()}`}</Ruqaa>
                  </p>
                  <p className="mt-2 text-[16px] leading-[1.8]">
                    {coming ? "وصلنا تأكيدكم، وننتظركم بكل محبة." : "وصلنا ردّكم، وسنفتقد وجودكم معنا."}
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="sr-only"
                  />

                  <label htmlFor="rsvp-name" className={labelClass}>
                    الاسم الكريم
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="الاسم الكامل"
                    autoComplete="name"
                    className={inputClass}
                  />

                  <fieldset className="mt-[18px]">
                    <legend className={labelClass}>هل ستشرّفوننا بالحضور؟</legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      <RadioOption name="attending" value="yes" checked={coming} onChange={() => setAttending("yes")}>
                        نعم، بإذن الله
                      </RadioOption>
                      <RadioOption name="attending" value="no" checked={!coming} onChange={() => setAttending("no")}>
                        نعتذر
                      </RadioOption>
                    </div>
                  </fieldset>

                  {coming && (
                    <fieldset className="mt-[18px]">
                      <legend className={labelClass}>هل سيرافقكم أحد؟</legend>
                      <div className="grid grid-cols-2 gap-2.5">
                        <RadioOption name="plusOne" value="yes" checked={plusOne === "yes"} onChange={() => setPlusOne("yes")}>
                          مرافق واحد
                        </RadioOption>
                        <RadioOption name="plusOne" value="no" checked={plusOne === "no"} onChange={() => setPlusOne("no")}>
                          بمفردي
                        </RadioOption>
                      </div>
                    </fieldset>
                  )}

                  <label htmlFor="rsvp-message" className={`${labelClass} mt-[18px]`}>
                    رسالة للعروسين
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتبوا تهنئة لأنس وسمية"
                    className={`${inputClass} block resize-none !text-start`}
                  />

                  {error && (
                    <p role="alert" className="mt-4 text-[15px] font-medium leading-[1.7] text-[#8c2f22]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-[22px] border border-hero-gold p-[3px] text-[16px] font-medium transition-colors hover:bg-white disabled:opacity-60"
                  >
                    <span className="block border border-hero-gold/40 px-[38px] py-[9px] leading-[1.6]">
                      {sending ? "جارٍ الإرسال…" : "إرسال الرد"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="envelope-front">
          <img src={envelopeOpen} alt="" draggable={false} className="envelope-pocket" />
        </div>
        <img src={envelopeClosed} alt="" draggable={false} className="envelope-closed" />
        <button
          type="button"
          aria-label={open ? "إغلاق ظرف تأكيد الحضور" : "فتح ظرف تأكيد الحضور"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="envelope-tap"
        />
      </div>
      {!open && <p className="mt-4 text-[15px] md:text-[17px]">اضغط لفتح الظرف</p>}
    </section>
  );
};
