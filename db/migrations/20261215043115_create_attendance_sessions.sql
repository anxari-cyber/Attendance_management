CREATE TABLE IF NOT EXISTS attendance_sessions (
  id text PRIMARY KEY,
  batch_id text NOT NULL,
  batch_name text NOT NULL,
  date date NOT NULL,
  marked_by text NOT NULL DEFAULT 'Institute staff',
  created_at timestamptz NOT NULL DEFAULT now(),
  students jsonb NOT NULL DEFAULT '[]'::jsonb,
  UNIQUE (batch_id, date)
);
CREATE TABLE IF NOT EXISTS attendance_records (
  id text PRIMARY KEY,
  session_id text NOT NULL REFERENCES attendance_sessions(id) ON DELETE CASCADE,
  student_id text NOT NULL,
  student_name text NOT NULL,
  status text NOT NULL CHECK (status IN ('PRESENT','ABSENT','LATE','LEAVE')),
  note text NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS attendance_sessions_date_idx ON attendance_sessions(date DESC);
CREATE INDEX IF NOT EXISTS attendance_records_session_idx ON attendance_records(session_id);
