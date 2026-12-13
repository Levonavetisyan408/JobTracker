# JobTrack — project 4

This is the original my-react-app starter with React 18 and Vite 4. The interface is in English.

## Run locally

Use Node.js 22 or 24. Open a terminal inside my-react-app.

    npm install
    npm run dev

Open the Local URL printed by Vite, usually http://localhost:5173. The same command starts the API. Leave the terminal running. Press Ctrl+C to stop.

## Where to start reading

1. src/main.jsx mounts the app. This file is unchanged from the starter.
2. src/App.jsx shows the navigation and which page opens at each URL.
3. src/pages/Applications.jsx filters and sorts the list. Details.jsx shows one job and confirms deletion.
4. src/pages/JobForm.jsx handles both adding and editing. Start with handleSubmit. An existing ID means edit.
5. src/jobs.js checks the form and calculates the results. Results.jsx displays the counts.
6. src/JobsContext.jsx shares jobs and statistics across pages. The form keeps unfinished changes in its own state.

Shared UI elements live in src/components. The useRequest hook in src/hooks sends requests and tracks loading and errors. useCallback keeps the request function stable for the loading effect. useMemo recalculates statistics when jobs change. useRef opens the delete dialog.

## Example for the presentation

Start with eight fictional applications. Four have replies, so the rate is 50%. Open Figma and change Sent to Interview. The Sent count drops from four to three, Interviews increase from two to three, and Results shows five replies out of eight (63% rounded). Refresh to show that the edit was saved.

Try saving an empty form, searching for a nonexistent company, clearing the filters and deleting a test record. To show the error state, block /api/jobs in the browser developer tools, reload, unblock the request and click Retry.

## API and storage

Vite connects /api/jobs to server/api.js during development and preview. Open the browser Network tab and refresh to see GET /api/jobs. POST adds a job. GET, PUT and DELETE on /api/jobs/:id read, update or remove one job. The server assigns the ID and validates each submission.

The server creates data/jobs.json on first run using server/examples.json. Changes stay on disk after a restart. To start empty, stop the server, back up data/jobs.json and replace its contents with []. Confirm this local API and storage method with your lecturer.

## Tests and deployment

    npm test
    npm run build
    npm start

Tests use a separate temporary directory. They check stage counts, validation, creating, reading, updating, persistence after restart, deletion and empty results. The production server serves dist and the API at http://127.0.0.1:3000. You can also run npm run preview after building.

The archive includes a local Git repository. Use git log --oneline to see the commits. For submission, push main to your own repository and deploy to a Node host with persistent storage. Use npm ci && npm run build for the build and npm start for launch. Set HOST to 0.0.0.0, use the host's PORT and point DATA_DIR to a persistent folder. Use one server instance. This demo has shared data and no sign-in, so use fictional examples on a public deployment. Submit the repository and deployed site links.
