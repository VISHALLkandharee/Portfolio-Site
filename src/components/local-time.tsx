"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timezone,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

/**
 * The current time where I am, so someone in another time zone can tell at a
 * glance whether I'm likely to be online. The server renders only the zone,
 * and the browser fills in the time.
 */
export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => clock.format(new Date()),
    () => null,
  );

  if (!time) return <>{site.timezoneLabel}</>;
  return (
    <>
      {time} here right now ({site.timezoneLabel})
    </>
  );
}
