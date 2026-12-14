import type { CaseStudy } from "./types";

export const saasPulse: CaseStudy = {
  lead: "SaaS Pulse is a dashboard for founders. Their app sends it events through an API, and it turns them into MRR, churn and a live feed of signups and upgrades.",
  facts: [
    { label: "My role", value: "Everything: product, interface, API, database" },
    { label: "Shape", value: "Next.js client and Express API, PostgreSQL and Redis" },
    { label: "Status", value: "Private beta with a waitlist, open source" },
  ],
  body: (
    <>
      <h2>The idea</h2>
      <p>
        Early founders read revenue in Stripe, signups in their own database and usage somewhere else, then paste it
        all into a spreadsheet that&apos;s a week behind. SaaS Pulse takes events straight from the founder&apos;s app
        through one endpoint, and keeps the numbers current on one screen.
      </p>

      <h2>What&apos;s in it</h2>
      <ul>
        <li>
          <strong>An ingestion API.</strong> The founder&apos;s app sends events to one endpoint with an API key, which
          they create from the developer settings page.
        </li>
        <li>
          <strong>Metering.</strong> Each account&apos;s monthly event count is kept in Redis and checked against the
          limits of its plan.
        </li>
        <li>
          <strong>Metrics.</strong> MRR and churn, each with its trend against the previous period, and revenue
          history month by month in Recharts.
        </li>
        <li>
          <strong>A live feed.</strong> New events reach the dashboard over Socket.io as they arrive.
        </li>
        <li>
          <strong>Accounts.</strong> Email and password with JWT, or GitHub sign-in, roles for admins, a waitlist with
          invites, and a Pro plan through Stripe.
        </li>
      </ul>

      <h2>Decisions worth explaining</h2>
      <h3>The API key is the identity</h3>
      <p>
        Ingestion requests carry an API key, not a user session. Middleware resolves the key to an account and applies
        a rate limit before the controller runs, so the ingestion code only ever sees requests it can attribute to
        someone.
      </p>
      <h3>Redis first, Postgres as the backstop</h3>
      <p>
        Every event needs the account&apos;s plan and usage, so those reads have to be cheap. They come from Redis,
        cached for 30 days. If Redis is unreachable, the API reads the same facts from Postgres instead of failing,
        and warms the cache again once Redis is back.
      </p>
      <h3>Events are checked against state</h3>
      <p>
        Apps retry, and webhooks arrive twice. An upgrade event for a customer who is already on that plan gets a 409
        with a clear message, instead of being counted a second time and inflating MRR.
      </p>

      <h2>The hard parts</h2>
      <ul>
        <li>
          <strong>Defining churn honestly.</strong> It&apos;s easy to compute and easy to compute wrongly. The
          definition has to match how a founder thinks about their own business.
        </li>
        <li>
          <strong>Live without being wasteful.</strong> A live feed is what people expect, not a reason to query the
          database on a timer. Pushing events as they happen keeps the dashboard current without polling.
        </li>
        <li>
          <strong>A public endpoint.</strong> Anything that accepts data from the internet needs authentication, rate
          limits, validation and security headers from the first day, not after launch.
        </li>
      </ul>

      <h2>Where it is now</h2>
      <p>
        SaaS Pulse is in private beta. The site at{" "}
        <a href="https://saas-pulse.vishallkumar.com">saas-pulse.vishallkumar.com</a> runs a waitlist, and the full code
        is on <a href="https://github.com/VISHALLkandharee/Saas-Pulse-">GitHub</a>.
      </p>
    </>
  ),
};
