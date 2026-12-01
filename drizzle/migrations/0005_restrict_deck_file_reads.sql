CREATE POLICY "Users can read own decks"
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'decks'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );