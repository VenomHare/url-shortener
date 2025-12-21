CREATE TABLE public."urls" (
  id text NOT NULL,
  user_id uuid NOT NULL,
  url text NOT NULL,
  updated_at TIMESTAMP default now(),
  created_at TIMESTAMP default now()
);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to call function before each update
CREATE TRIGGER trigger_set_updated_at
BEFORE UPDATE ON public."urls"
FOR EACH ROW
EXECUTE PROCEDURE public.set_updated_at();

ALTER TABLE public."urls" 
ADD COLUMN redirects int default 0;

ALTER TABLE public."urls"
ADD constraint "pk_urls" primary key("id");

ALTER TABLE public."urls"
ADD constraint "fk_urls_user" foreign key("user_id") references auth.users("id");

ALTER TABLE public."urls" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read his links"
ON public."urls"
FOR SELECT
USING (true);

CREATE POLICY "User can insert his links"
ON public."urls"
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "User can update his links"
ON public."urls"
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);


CREATE POLICY "User can delete his links"
ON public."urls"
FOR DELETE
USING (auth.uid() = user_id);