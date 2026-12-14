import type { CaseStudy } from "./types";

export const routeMaster: CaseStudy = {
  lead: "Routemaster is for groomers who drive to their clients. It shows who is due for their next appointment, keeps repeat visits on the calendar, and plans the shortest drive through the day's stops.",
  facts: [
    { label: "My role", value: "Everything: product, interface, database, integrations" },
    { label: "Shape", value: "Next.js 16 on Vercel, Supabase for data and auth" },
    { label: "Status", value: "Live with a free trial, still in active development" },
  ],
  body: (
    <>
      <h2>Who it&apos;s for</h2>
      <p>
        A mobile groomer&apos;s admin happens after the work is done: planning next week&apos;s route on a Sunday
        night, texting clients one by one with arrival times, and noticing too late that a regular hasn&apos;t booked
        in two months. Routing software exists, but it&apos;s priced and shaped for fleets. Routemaster is for one
        person with a phone and a van. It also suits pool technicians and mobile detailers, but every decision starts
        from the groomer&apos;s day.
      </p>

      <h2>What it does</h2>
      <ul>
        <li>
          <strong>Rebooking.</strong> Routemaster learns how often each client books. Someone without enough history
          gets the usual cycle for their service, six weeks for grooming. Clients who are due, with nothing booked,
          show up with a ready-written text.
        </li>
        <li>
          <strong>Repeat appointments.</strong> Set a client to every four, six or eight weeks once, and their visits
          fill in on the schedule.
        </li>
        <li>
          <strong>Route planning.</strong> The day&apos;s stops are put in the shortest driving order that still meets
          each appointment window, drawn on a Leaflet map, and the rest of the day can be replanned when a job runs
          long.
        </li>
        <li>
          <strong>Filling cancellations.</strong> When a slot opens up, it suggests due clients within 8 km of
          today&apos;s route.
        </li>
        <li>
          <strong>Arrival texts and a morning email.</strong> Arrival messages for the whole day are prepared at once,
          kept to a single 160-character SMS including the opt-out line. An agenda email goes out every morning.
        </li>
        <li>
          <strong>The business side.</strong> Supply tracking with low-stock alerts, profit after supply costs, and a
          Stripe subscription with a 14-day trial.
        </li>
      </ul>

      <h2>Decisions worth explaining</h2>
      <h3>Let a solver do the routing</h3>
      <p>
        Ordering stops with time windows is a vehicle routing problem, and good solvers for it already exist.
        Routemaster sends the jobs, their visit lengths and their appointment windows to VROOM through openrouteservice,
        and gets back an order, arrival times and anything that couldn&apos;t fit. My code&apos;s job is everything
        around that call: geocoding, validating input, coping with a slow or failed response, and showing the result
        in a way a groomer can trust.
      </p>
      <h3>Security lives in the database</h3>
      <p>
        Supabase lets the browser query Postgres directly, which is only safe with row level security. Each table has
        policies that limit rows to their owner, and later migrations lock down billing columns and function
        privileges, so nobody can upgrade their own plan from the browser console.
      </p>
      <h3>Expensive endpoints are rate limited per user</h3>
      <p>
        Optimising a route calls an external API with a quota. The endpoint caps requests per user, refuses oversized
        request bodies before parsing them, and tells the client how many seconds to wait when the cap is hit.
      </p>
      <h3>Local time, everywhere</h3>
      <p>
        Appointment windows, arrival estimates and the morning email all depend on the groomer&apos;s time zone, not
        the server&apos;s. The scheduling code works with zoned times throughout, and that code has its own tests.
      </p>

      <h2>The hard parts</h2>
      <ul>
        <li>
          <strong>Suggestions that help instead of nag.</strong> Clients appear a few days before they&apos;re due and
          drop off after six months, on the assumption they&apos;ve moved on.
        </li>
        <li>
          <strong>Replanning mid-day.</strong> A late job or a cancellation changes the rest of the route, but not the
          stops already finished.
        </li>
        <li>
          <strong>Keeping it honest.</strong> Jest tests cover recurrence, rebooking, payments, Stripe subscription
          state, rate limiting, SMS text and time zones, and GitHub Actions runs them on every push.
        </li>
      </ul>

      <h2>Where it is now</h2>
      <p>
        Routemaster is live at <a href="https://routemaster.vishallkumar.com">routemaster.vishallkumar.com</a> with a
        14-day free trial, and I&apos;m still building it. The code is on{" "}
        <a href="https://github.com/VISHALLkandharee/Route-Master">GitHub</a>.
      </p>
    </>
  ),
};
