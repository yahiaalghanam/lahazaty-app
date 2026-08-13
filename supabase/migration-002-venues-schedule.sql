-- Run this in your existing Supabase project's SQL Editor if you already
-- ran the original schema.sql before venues/schedule were added to it —
-- adds the two new columns without touching any existing data.

alter table events add column if not exists venues jsonb not null default '[]';
alter table events add column if not exists schedule jsonb not null default '[]';

-- Optional: populate the demo "nour-sultan" event with sample venues and
-- a schedule, matching what the mock data shows.
update events
set
  venues = '[
    {"hallLabel":"قسم الرجال","name":"قاعة الماسة — الطابق الأرضي","mapsUrl":"https://www.google.com/maps/search/?api=1&query=قاعة+الماسة+الرياض"},
    {"hallLabel":"قسم النساء","name":"قاعة الماسة — الطابق العلوي","mapsUrl":"https://www.google.com/maps/search/?api=1&query=قاعة+الماسة+الرياض"}
  ]'::jsonb,
  schedule = '[
    {"time":"٩:٠٠ م","label":"استقبال الضيوف"},
    {"time":"٩:٤٥ م","label":"دخول العروسين"},
    {"time":"١٠:٣٠ م","label":"حفل العشاء"},
    {"time":"١٢:٠٠ ص","label":"قطع الكيكة"}
  ]'::jsonb
where slug = 'nour-sultan';
