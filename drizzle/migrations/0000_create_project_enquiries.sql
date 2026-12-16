CREATE TABLE public.project_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  service text NOT NULL,
  budget text,
  timeline text,
  project_details text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX project_enquiries_created_at_idx ON public.project_enquiries (created_at DESC);

GRANT ALL ON public.project_enquiries TO service_role;

ALTER TABLE public.project_enquiries ENABLE ROW LEVEL SECURITY;