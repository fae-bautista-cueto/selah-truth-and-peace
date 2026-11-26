DROP POLICY IF EXISTS "anyone can submit contact message" ON public.contact_messages;
DROP POLICY IF EXISTS "anyone can join waitlist" ON public.waitlist_signups;
REVOKE INSERT ON public.contact_messages FROM anon, authenticated;
REVOKE INSERT ON public.waitlist_signups FROM anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
GRANT ALL ON public.waitlist_signups TO service_role;