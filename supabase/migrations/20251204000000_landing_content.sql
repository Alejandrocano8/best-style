-- Contenido editable de la landing (singleton)
CREATE TABLE IF NOT EXISTS landing_content (
  id INTEGER PRIMARY KEY,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT landing_content_singleton CHECK (id = 1)
);

ALTER TABLE landing_content ENABLE ROW LEVEL SECURITY;
