import type { CaseStudy } from "./types";

export const taskFlow: CaseStudy = {
  lead: "TaskFlow is a task manager for small teams. Each team gets its own workspace, a Kanban board that updates for everyone at once, roles that decide who can do what, and a paid plan through Stripe.",
  facts: [
    { label: "My role", value: "Everything: product, interface, API, database, deployment" },
    { label: "Shape", value: "Next.js client and Express API in one repository" },
    { label: "Status", value: "Live, free to try, open source" },
  ],
  body: (
    <>
      <h2>Why I built it</h2>
      <p>
        Most task board projects stop at the board. The parts a team would actually pay for come after that: keeping
        each team&apos;s data separate, deciding who can do what, taking payment, and telling people about changes
        without making them refresh. I built TaskFlow to do all of that properly, on my own, from the schema up.
      </p>

      <h2>What&apos;s in it</h2>
      <ul>
        <li>
          <strong>Workspaces and roles.</strong> People belong to workspaces through a membership that carries a role:
          Owner, Admin or Member. Teammates join through invite links that expire.
        </li>
        <li>
          <strong>A live Kanban board.</strong> Cards move between columns with drag and drop (dnd-kit), update in the
          browser straight away, and are saved through the API. Socket.io pushes changes and notifications to each
          signed-in user.
        </li>
        <li>
          <strong>Comments and history</strong> on every task, in a drawer that opens from the board.
        </li>
        <li>
          <strong>Billing.</strong> Free workspaces are capped on projects and members. Pro removes the caps through
          Stripe Checkout, and the Stripe Customer Portal handles card changes and cancellations.
        </li>
        <li>
          <strong>Notifications.</strong> An in-app bell, email through Resend when you&apos;re assigned something, and
          a reminder the day before a task is due.
        </li>
      </ul>

      <h2>Decisions worth explaining</h2>
      <h3>Membership is the boundary</h3>
      <p>
        Anything that touches a workspace first looks up the caller&apos;s membership in it. No membership means a 403,
        whatever ID was in the URL. In multi-tenant apps the leak is almost always one query that forgot its filter,
        so the check lives in one place instead of being remembered in every handler.
      </p>
      <h3>Stripe decides the plan, not the browser</h3>
      <p>
        Coming back from Checkout doesn&apos;t upgrade anything by itself. A workspace&apos;s plan only changes when
        Stripe&apos;s webhooks say so: <code>checkout.session.completed</code>, <code>invoice.payment_succeeded</code>,{" "}
        <code>invoice.payment_failed</code>, <code>customer.subscription.updated</code> and{" "}
        <code>customer.subscription.deleted</code>. A closed tab or a declined renewal still ends with the right plan.
      </p>
      <h3>Slow work goes on a queue</h3>
      <p>
        Sending email inside a request makes the API as slow and as fragile as the email provider. TaskFlow puts every
        email on a BullMQ queue in Redis, retried up to three times with backoff, and a repeatable job runs every
        morning at eight to find tasks due tomorrow and queue their reminders. Nobody waits on an email to finish
        saving a task.
      </p>
      <h3>Two apps, one owner of the data</h3>
      <p>
        The repository holds a Next.js client and an Express 5 API, each with its own Dockerfile and wired together
        with Docker Compose for local work. Only the API talks to PostgreSQL, through Prisma. The client never sees a
        connection string.
      </p>

      <h2>The hard parts</h2>
      <ul>
        <li>
          <strong>Optimistic drag and drop.</strong> A card has to move the moment you let go of it, then still agree
          with the server and with everyone else&apos;s board afterwards.
        </li>
        <li>
          <strong>Downgrades.</strong> Losing Pro has to bring the limits back without locking anyone out of work they
          already have.
        </li>
        <li>
          <strong>Proving it works.</strong> Jest and Supertest cover the auth, billing and task controllers, and
          GitHub Actions runs linting, type checks and tests on every push and pull request.
        </li>
      </ul>

      <h2>Where it is now</h2>
      <p>
        TaskFlow is live at <a href="https://taskflow.vishallkumar.com">taskflow.vishallkumar.com</a>. You can create a
        free workspace and try the board, or read the code on{" "}
        <a href="https://github.com/VISHALLkandharee/Task-Flow">GitHub</a>.
      </p>
    </>
  ),
};
