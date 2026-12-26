import { Pinyon_Script } from "next/font/google";

export const script = Pinyon_Script({ subsets: ["latin"], weight: "400" });
export const EASE = [0.65, 0, 0.35, 1] as const;

export const paperRight = "h-full w-full rounded-r-md border border-border bg-card p-4";
export const paperLeft = "h-full w-full rounded-l-md border border-border bg-card p-4";

export function Lines() {
  return (
    <div className="mt-4 flex flex-col gap-3">
      {[92, 78, 86, 64, 88, 52].map((w, i) => (
        <span key={i} className="h-px bg-primary/30" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

// Recto et verso d'une feuille qui tourne
export function Faces({ front, back }: { front: React.ReactNode; back: React.ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 backface-hidden">{front}</div>
      <div className="absolute inset-0 backface-hidden transform-[rotateY(180deg)]">{back}</div>
    </>
  );
}