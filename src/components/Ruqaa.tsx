// At the end of a word, Aref Ruqaa melts the two dots of ق into its tail, so it reads as if they were missing.
// The font also carries a dotted ق (its "jalt" shapes): words that end in ق are set with it.
export const Ruqaa = ({ children }: { children: string }) => (
  <>
    {children.split(/(\s+)/).map((word, i) =>
      /ق[\u064B-\u0652]*[،.!؟]*$/.test(word) ? (
        <span key={i} style={{ fontFeatureSettings: '"jalt"' }}>{word}</span>
      ) : (
        word
      ),
    )}
  </>
);
