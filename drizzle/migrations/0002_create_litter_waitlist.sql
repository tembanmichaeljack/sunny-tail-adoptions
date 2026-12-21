CREATE TABLE public.litter_waitlist (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 200), email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'), phone text CHECK (char_length(phone) <= 50), preferences text CHECK (char_length(preferences) <= 2000), created_at timestamptz NOT NULL DEFAULT now(), status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')));
GRANT INSERT ON public.litter_waitlist TO anon, authenticated;
GRANT SELECT ON public.litter_waitlist TO authenticated;
GRANT ALL ON public.litter_waitlist TO service_role;
ALTER TABLE public.litter_waitlist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can join waitlist" ON public.litter_waitlist FOR INSERT TO anon, authenticated WITH CHECK (status = 'new');
CREATE POLICY "Administrators can view waitlist" ON public.litter_waitlist FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE INDEX litter_waitlist_created_at_idx ON public.litter_waitlist (created_at DESC, id DESC);