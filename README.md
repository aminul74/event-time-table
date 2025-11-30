# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

````js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # Event Time Table (React + TypeScript + Vite)

    Small React + TypeScript app (Vite + MUI) to create and view venue-based events on a daily timetable.

    ## Quick start

    1. Install dependencies

    ```powershell
    npm install
    ```

    2. Run development server

    ```powershell
    npm run dev
    ```

    3. Open in your browser (Vite prints the local URL, typically `http://localhost:5173`).

    ## Project notes

    - Create Event: top-right `Create Event` button opens a modal to add an event.
    - Clear All: top-left `Clear All` clears the app's localStorage and removes all events.
    - Persistence: events are persisted to `localStorage` under the key `event-timetable-events-v2` (earlier versions used `event-timetable-events`).
    - Overlap validation: the app prevents adding events that overlap on the same day & venue and shows a toast message.

    ## Important files

    - `src/App.tsx` — app composition and top-level state (now simplified; most logic moved to components).
    - `src/components/EventTimeTable.tsx` — renders the schedule grid.
    - `src/components/EventForm.tsx` — form for creating events.
    - `src/components/CreateEventDialog.tsx` — dialog wrapper for the form and validation.
    - `src/components/TopBar.tsx` — top row with `Clear All` and `Create Event` buttons.
    - `src/context/EventContext.tsx` — context provider that centralizes localStorage persistence and event CRUD.
    - `src/utils/events.ts` — utility functions (e.g. overlap check and slot constants).

    ## Editing & configuration

    - Time slots and slot math: change `SLOTS_PER_HOUR`, `START_HOUR`, and `END_HOUR` in `src/utils/events.ts` and `src/components/EventForm.tsx` if needed.
    - Venue data: `src/data/venues.ts` defines venue names and colors.

    ## Suggested next steps

    - Add edit/delete event UI (EventContext already exposes `updateEvent` and `deleteEvent`).
    - Add tests for `checkEventOverlap` in `src/utils/events.ts`.
    - Move toast/snackbar into a `ToastProvider` to allow showing notifications from any component.

    If you want, I can implement any of the suggested follow-ups now (dialog extraction, toast provider, edit/delete UI, tests).
  },
````
