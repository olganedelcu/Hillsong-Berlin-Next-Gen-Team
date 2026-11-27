-- Run once in the Supabase SQL editor when hosting on GitHub Pages (static site, no server).
-- Visitors' browsers now sign lesson photo URLs themselves, so storage must allow reading
-- ONLY the files attached to published lessons. Drafts and unlinked files stay private.
DROP POLICY IF EXISTS published_image_read ON storage.objects;
CREATE POLICY published_image_read ON storage.objects FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'lesson-images'
    AND EXISTS (SELECT 1 FROM public.lessons l WHERE l.published AND storage.objects.name = ANY(l.images))
  );
