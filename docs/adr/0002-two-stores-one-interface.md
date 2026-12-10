# One store interface with a JSON-file and a Postgres implementation

All persistence goes through a single store interface. Without a database URL it uses a JSON file (in `/tmp` on serverless hosts, so it is not durable there); with one it uses Postgres via Drizzle. This keeps local and classroom-demo use zero-setup, but the Postgres path has not been exercised end to end, and the two must stay behaviourally identical.
