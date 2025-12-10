ALTER TABLE datasets
  ADD COLUMN b2_key TEXT,
  ADD COLUMN file_url TEXT,
  ADD COLUMN file_size_bytes BIGINT,
  ADD COLUMN mime_type TEXT;

