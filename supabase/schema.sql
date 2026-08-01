-- =====================================================================
-- Tengoto — schema completo
-- Pegá TODO este archivo en el SQL Editor de Supabase y ejecutalo.
-- Es idempotente: podés correrlo más de una vez sin romper nada.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Tabla de objetos
-- ---------------------------------------------------------------------
create table if not exists public.items (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references auth.users (id) on delete cascade,
  name        text not null,
  category    text not null,
  location    text not null,
  description text not null default '',
  image_path  text,
  created_at  timestamptz not null default now()
);

create index if not exists items_owner_created_idx
  on public.items (owner_id, created_at desc);

-- ---------------------------------------------------------------------
-- 2. Row Level Security: cada usuario solo ve y toca lo suyo
-- ---------------------------------------------------------------------
alter table public.items enable row level security;

drop policy if exists "items_select_own" on public.items;
create policy "items_select_own" on public.items
  for select using (auth.uid() = owner_id);

drop policy if exists "items_insert_own" on public.items;
create policy "items_insert_own" on public.items
  for insert with check (auth.uid() = owner_id);

drop policy if exists "items_update_own" on public.items;
create policy "items_update_own" on public.items
  for update using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

drop policy if exists "items_delete_own" on public.items;
create policy "items_delete_own" on public.items
  for delete using (auth.uid() = owner_id);

-- ---------------------------------------------------------------------
-- 3. Bucket privado para las fotos
--    Las fotos se guardan como  <uid>/<archivo>  y se sirven con
--    signed URLs temporales, así nadie puede abrirlas sin tu sesión.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('item-images', 'item-images', false)
on conflict (id) do nothing;

drop policy if exists "item_images_select_own" on storage.objects;
create policy "item_images_select_own" on storage.objects
  for select using (
    bucket_id = 'item-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "item_images_insert_own" on storage.objects;
create policy "item_images_insert_own" on storage.objects
  for insert with check (
    bucket_id = 'item-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "item_images_delete_own" on storage.objects;
create policy "item_images_delete_own" on storage.objects
  for delete using (
    bucket_id = 'item-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ---------------------------------------------------------------------
-- 4. Realtime: para que la lista se actualice sola entre dispositivos
-- ---------------------------------------------------------------------
do $$
begin
  alter publication supabase_realtime add table public.items;
exception
  when duplicate_object then null;
end $$;
