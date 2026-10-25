CREATE TABLE public.quote_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  suburb text NOT NULL,
  postcode text NOT NULL,
  preferred_contact text NOT NULL DEFAULT 'email',
  preferred_time text,
  vehicle jsonb NOT NULL DEFAULT '{}'::jsonb,
  services jsonb NOT NULL DEFAULT '[]'::jsonb,
  modifications jsonb NOT NULL DEFAULT '{}'::jsonb,
  quote_summary jsonb NOT NULL DEFAULT '{}'::jsonb,
  notes text,
  status text NOT NULL DEFAULT 'new',
  fingerprint text NOT NULL
);
GRANT ALL ON public.quote_enquiries TO service_role;
ALTER TABLE public.quote_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX quote_enquiries_fp_idx ON public.quote_enquiries (fingerprint, created_at DESC);