-- Create bookmarks table (user ↔ hobby bookmarks)
CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    hobby_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, hobby_id)
);

CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON public.bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_hobby_id ON public.bookmarks(hobby_id);

ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

COMMENT ON TABLE public.bookmarks IS '사용자 북마크 테이블';
COMMENT ON COLUMN public.bookmarks.hobby_id IS '취미 ID (hobbies.ts의 id와 매칭)';

DROP POLICY IF EXISTS "Users can view their own bookmarks" ON public.bookmarks;
DROP POLICY IF EXISTS "Users can insert their own bookmarks" ON public.bookmarks;
DROP POLICY IF EXISTS "Users can delete their own bookmarks" ON public.bookmarks;

CREATE POLICY "Users can view their own bookmarks" ON public.bookmarks
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own bookmarks" ON public.bookmarks
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can delete their own bookmarks" ON public.bookmarks
    FOR DELETE USING (true);

DROP TRIGGER IF EXISTS update_bookmarks_updated_at ON public.bookmarks;
CREATE TRIGGER update_bookmarks_updated_at
    BEFORE UPDATE ON public.bookmarks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.bookmarks TO service_role;
GRANT SELECT, INSERT, DELETE ON TABLE public.bookmarks TO authenticated;

-- PostgREST 스키마 캐시 갱신 (테이블 생성 직후 PGRST205 방지)
NOTIFY pgrst, 'reload schema';