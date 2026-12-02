"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

/** Current time in Nepal, refreshed once a minute. Renders empty on the server. */
export function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: profile.timezone,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ? `${time} NPT` : ""}
    </span>
  );
}
