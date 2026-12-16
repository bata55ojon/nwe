import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

type CountdownTimerProps = {
  /** Tempo inicial em segundos (ex.: 900 = 15 minutos, 3600 = 1 hora) */
  seconds?: number;
  label?: string;
  className?: string;
};

export function CountdownTimer({
  seconds = 900,
  label = "OFFER ENDS IN",
  className = "",
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    setRemaining(seconds);
  }, [seconds]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining((prev) => (prev > 1 ? prev - 1 : seconds));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [seconds]);

  const safe = Math.max(0, remaining);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={`inline-flex flex-col items-center gap-1.5 rounded-2xl border border-primary/50 bg-black/80 px-5 py-3 shadow-glow backdrop-blur-md sm:px-7 sm:py-3.5 ${className}`}
    >
      <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-primary sm:text-sm">
        <Flame className="size-4 shrink-0 fill-current" />
        <span>{label}</span>
      </div>

      <div className="flex items-center gap-2 font-mono tabular-nums">
        {hrs > 0 && (
          <>
            <div className="flex flex-col items-center rounded-xl border border-primary/30 bg-primary/15 px-3 py-1.5 sm:px-4 sm:py-2">
              <span className="text-2xl font-black leading-none text-foreground sm:text-4xl">
                {pad(hrs)}
              </span>
              <span className="mt-1 text-[9px] font-bold tracking-widest text-muted-foreground">
                HRS
              </span>
            </div>
            <span className="text-2xl font-black text-primary sm:text-4xl">:</span>
          </>
        )}

        <div className="flex flex-col items-center rounded-xl border border-primary/30 bg-primary/15 px-3.5 py-1.5 sm:px-5 sm:py-2">
          <span className="text-3xl font-black leading-none text-foreground sm:text-5xl">
            {pad(mins)}
          </span>
          <span className="mt-1 text-[9px] font-bold tracking-widest text-muted-foreground">
            MIN
          </span>
        </div>

        <span className="animate-pulse text-3xl font-black text-primary sm:text-5xl">
          :
        </span>

        <div className="flex flex-col items-center rounded-xl border border-primary/30 bg-primary/15 px-3.5 py-1.5 sm:px-5 sm:py-2">
          <span className="text-3xl font-black leading-none text-primary sm:text-5xl">
            {pad(secs)}
          </span>
          <span className="mt-1 text-[9px] font-bold tracking-widest text-muted-foreground">
            SEC
          </span>
        </div>
      </div>
    </div>
  );
}
