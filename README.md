# SwiftParcel Courier Booking & Tracking System

## Run locally
1. Install Node.js and MongoDB Community Server; start MongoDB.
2. In `backend`, copy `.env.example` to `.env`, set `MONGO_URI` and a private `JWT_SECRET`.
3. Run `npm install`, then `npm run seed`, then `npm start` in `backend`.
4. In `frontend`, copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.
5. Open the Vite URL. Register a customer and log in.

## Agent account
Register a user, then update that user's `role` to `agent` in MongoDB Compass (Customer collection). The public registration route always creates customers.

## Richardson Maturity Model
Level 2: the API uses HTTP resources, distinct URIs, and standard HTTP verbs/status codes. It does not implement hypermedia controls required for Level 3.

## Measurements to complete during the exam
Record actual values from your own build and Postman tests; do not invent measurements.

| Build | Main JS bundle size |
|---|---|
| Before lazy loading | Record actual value |
| After lazy loading | Record actual value |

| Request | MISS 1 | MISS 2 | MISS 3 | Average |
|---|---:|---:|---:|---:|
| X-Cache: MISS | Record | Record | Record | Calculate |
| X-Cache: HIT | Record | Record | Record | Calculate |

## Scaling analysis
With three backend instances, each node-cache is separate, so one instance may serve stale data after another updates a hub; replace it with shared Redis. Each in-process EventEmitter only reaches listeners in its own process; replace it with a shared message broker such as RabbitMQ. Keeping application instances stateless and moving shared state and background messaging to external services supports horizontal scaling.

## Notes
The frontend and backend are separated. Never commit the real `.env`; commit only `.env.example`. Add your own required screenshots and actual measured values to the exam report and README.
