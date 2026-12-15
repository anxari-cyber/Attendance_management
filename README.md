# Training Institute Attendance

A small attendance overview with editable batch rosters and automatic sample sessions. The sample data creates two batches with **10 students each** and up to ten recent days of attendance. Seed logic preserves existing sessions and skips occupied batch/date combinations.

## Configuration

Set `DATABASE_URL` to a PostgreSQL connection string in the environment. The app expects the attendance tables created by the included migration; database migrations are managed separately from app startup.

## Run

```sh
npm install
npm run dev
```

Open `/attendance`. The roster editor lets you add and remove student names for a selected batch.
