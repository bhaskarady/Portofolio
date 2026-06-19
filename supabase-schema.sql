-- Buat tabel projects
CREATE TABLE public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  demo_url TEXT,
  github_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Aktifkan RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Izinkan semua orang membaca (SELECT) data project
CREATE POLICY "Allow public read access on projects" ON public.projects FOR SELECT USING (true);

-- Hanya user yang sudah login (authenticated) yang bisa menambah data
CREATE POLICY "Allow authenticated insert on projects" ON public.projects FOR INSERT TO authenticated WITH CHECK (true);

-- Hanya user yang sudah login (authenticated) yang bisa mengupdate data
CREATE POLICY "Allow authenticated update on projects" ON public.projects FOR UPDATE TO authenticated USING (true);

-- Hanya user yang sudah login (authenticated) yang bisa menghapus data
CREATE POLICY "Allow authenticated delete on projects" ON public.projects FOR DELETE TO authenticated USING (true);

---

-- Buat tabel certificates
CREATE TABLE public.certificates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  image_url TEXT NOT NULL,
  issue_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Aktifkan RLS
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- Izinkan semua orang membaca (SELECT) data sertifikat
CREATE POLICY "Allow public read access on certificates" ON public.certificates FOR SELECT USING (true);

-- Hanya user yang sudah login (authenticated) yang bisa menambah data
CREATE POLICY "Allow authenticated insert on certificates" ON public.certificates FOR INSERT TO authenticated WITH CHECK (true);

-- Hanya user yang sudah login (authenticated) yang bisa mengupdate data
CREATE POLICY "Allow authenticated update on certificates" ON public.certificates FOR UPDATE TO authenticated USING (true);

-- Hanya user yang sudah login (authenticated) yang bisa menghapus data
CREATE POLICY "Allow authenticated delete on certificates" ON public.certificates FOR DELETE TO authenticated USING (true);
