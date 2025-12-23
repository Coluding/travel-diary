# Reisetagebuch - Setup Anleitung

Ein modernes Reisetagebuch als Weihnachtsgeschenk! 🎄✈️

## 🚀 Schnellstart

### 1. Abhängigkeiten installieren

Die Abhängigkeiten sind bereits installiert. Falls nötig:

```bash
npm install
```

### 2. Supabase Backend einrichten

#### Schritt 1: Supabase Projekt erstellen

1. Gehe zu [supabase.com](https://supabase.com)
2. Erstelle ein kostenloses Konto
3. Klicke auf "New Project"
4. Wähle einen Namen (z.B. "reisetagebuch")
5. Wähle ein sicheres Passwort
6. Wähle eine Region (z.B. "Europe West")
7. Klicke auf "Create new project"

#### Schritt 2: Datenbank-Tabelle erstellen

1. Gehe im Supabase Dashboard zu "SQL Editor"
2. Klicke auf "New query"
3. Füge folgenden SQL-Code ein:

```sql
-- Erstelle die Einträge-Tabelle
create table entries (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  content text not null,
  location_name text not null,
  latitude decimal not null,
  longitude decimal not null,
  entry_date date not null,
  photos text[] default '{}'::text[]
);

-- Aktiviere Row Level Security (RLS)
alter table entries enable row level security;

-- Erstelle Policies für öffentlichen Zugriff (für Single-User-App)
create policy "Allow public read access"
  on entries for select using (true);

create policy "Allow public insert access"
  on entries for insert with check (true);

create policy "Allow public update access"
  on entries for update using (true) with check (true);

create policy "Allow public delete access"
  on entries for delete using (true);
```

4. Klicke auf "Run" um die Tabelle zu erstellen

#### Schritt 3: Storage Bucket erstellen

1. Gehe im Supabase Dashboard zu "Storage"
2. Klicke auf "Create a new bucket"
3. Name: `travel-photos`
4. Wähle "Public bucket" (damit Fotos angezeigt werden können)
5. Klicke auf "Create bucket"
6. Gehe zu "SQL Editor" und führe folgendes aus:

```sql
-- Storage Policies für Foto-Upload
create policy "Allow public uploads"
on storage.objects for insert
to public
with check (bucket_id = 'travel-photos');

create policy "Allow public reads"
on storage.objects for select
to public
using (bucket_id = 'travel-photos');
```

#### Schritt 4: Umgebungsvariablen konfigurieren

1. Gehe im Supabase Dashboard zu "Settings" → "API"
2. Kopiere die "Project URL" und den "anon public" API Key
3. Erstelle eine `.env` Datei im Projektordner:

```bash
cp .env.example .env
```

4. Öffne die `.env` Datei und füge deine Werte ein:

```
VITE_SUPABASE_URL=https://dein-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=dein-anon-key
```

### 3. Anwendung starten

```bash
npm run dev
```

Die Anwendung läuft jetzt auf [http://localhost:5173](http://localhost:5173)

## 📱 Features

- **Karte**: Interaktive Weltkarte mit allen Reisezielen
- **Zeitleiste**: Chronologische Übersicht aller Einträge
- **Neueste**: Die aktuellsten Reiseerlebnisse
- **Entdecken**: Highlights und zufällige Erinnerungen

## 🎨 Technologie-Stack

- **React 19** - Moderne UI-Bibliothek
- **TypeScript** - Typsicherheit
- **Tailwind CSS** - Utility-First CSS
- **Framer Motion** - Animationen
- **React Leaflet** - Interaktive Karten
- **Supabase** - Backend & Datenbank
- **TanStack Query** - Daten-Management

## 📝 Verwendung

1. Klicke auf "Neuer Eintrag" um einen Reiseeintrag zu erstellen
2. Fülle Titel, Datum, Ort und deine Geschichte aus
3. Lade optional Fotos hoch
4. Wähle einen Ort auf der Karte
5. Speichere den Eintrag

## 🎁 Für Produktions-Deployment

### Vercel (Empfohlen)

1. Pushe den Code zu GitHub
2. Gehe zu [vercel.com](https://vercel.com)
3. Importiere dein Repository
4. Füge die Umgebungsvariablen hinzu:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy!

### Netlify

1. Pushe den Code zu GitHub
2. Gehe zu [netlify.com](https://netlify.com)
3. Importiere dein Repository
4. Build Command: `npm run build`
5. Publish Directory: `dist`
6. Füge die Umgebungsvariablen hinzu
7. Deploy!

## 🔒 Sicherheitshinweis

Die aktuelle Konfiguration erlaubt allen Zugriff auf die Datenbank. Für eine produktive Multi-User-Anwendung solltest du:

1. Supabase Authentication aktivieren
2. Row Level Security Policies anpassen
3. Nur authentifizierten Benutzern Zugriff gewähren

## 💡 Tipps

- Fotos werden automatisch komprimiert (max. 1920px Breite)
- Die App funktioniert auf Desktop, Tablet und Smartphone
- Alle Texte sind auf Deutsch
- Einträge können auch ohne Fotos erstellt werden

## 🎄 Frohe Weihnachten!

Viel Spaß beim Dokumentieren deiner Reisen! ✈️🌍
