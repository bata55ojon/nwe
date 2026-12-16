import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

type CountdownTimerProps = {
  /** Tempo inicial em segundos (ex.: 900 = 15 minutos, 3600 = 1 hora) */
  seconds?: number;
  label?: string;
  className?: string;
};

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;

  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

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

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-primary/40 bg-black/70 px-3.5 py-1.5 text-xs font-bold tracking-wider text-primary backdrop-blur-sm ${className}`}
    >
      <Timer className="size-3.5 shrink-0" />
      <span>{label}:</span>
      <span className="font-mono text-sm tabular-nums text-foreground">
        {formatTime(remaining)}
      </span>
    </div>
  );
}
