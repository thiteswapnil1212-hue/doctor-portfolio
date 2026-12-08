# Smile Care Dental Clinic Portfolio — Freelance Client Project

A responsive dentist portfolio website with a treatment catalogue, dental learning guides, a local media gallery, camera capture, patient records, and a browser-only admin page. Built as a freelance client project with Next.js, TypeScript and Tailwind CSS. Doctor content is sample data until real clinic details are supplied.

## Features

- Doctor profile — photo, qualifications (BDS, MDS), experience, specializations
- Treatments — 4 treatments with details (video link can be added from Admin)
- Patient Learning Centre — 5 guides (brushing, braces care, post-root-canal care, kids' dental hygiene, foods and dental health) with videos
- Media gallery — photos and videos, add/delete from Admin
- Camera capture — doctor-only photo/video capture, saved to the gallery
- Patient records — local record form, list, search and delete
- Admin panel — the doctor can edit his photo, introduction, experience, specializations, treatment video links, learning guide video links, testimonials, awards, innovation cards, social links and contact details. Login persists across reloads, with a Log out button.
- Mobile menu — hamburger menu on mobile with all 5 links, 44px tap targets
- Hero contact — Call and WhatsApp buttons on the home page
- PWA offline support — Home, Treatments and Learning Centre list pages work offline
- Fully responsive — checked on mobile (320–430px), tablet (768px) and desktop, in plain English throughout

## Architecture

```mermaid
flowchart TD
    Patient["Patient (Visitor)<br/>Views Home, Treatments,<br/>Learning Centre, Media<br/>Call / WhatsApp only"]
    Doctor["Doctor (Admin)<br/>Logs in at /admin<br/>Edits content, photos,<br/>videos, records"]
    Browser["Browser / Device<br/>Chrome / Phone<br/>PWA installed<br/>Offline list pages"]

    subgraph Frontend["Frontend — Next.js App Router (Vercel test deploy)"]
        Home["Home"]
        Treatments["Treatments"]
        Learning["Learning Centre"]
        Media["Media"]
        Records["Records"]
        Camera["Camera (doctor-only)"]
        Admin["Admin Panel"]
        Nav["Header / Footer<br/>Mobile menu • 44px tap targets<br/>Hero Call / WhatsApp buttons"]
    end

    subgraph LocalData["Local Data — Dexie / IndexedDB"]
        Photos["Photos (data URLs) • Records"]
        Edits["Testimonials • Awards • Innovation<br/>Edits override sample data"]
    end

    subgraph SampleData["Sample Data — data/doctor.ts"]
        DoctorInfo["Doctor, treatments, guides,<br/>testimonials, awards, videos<br/>Single place to replace real info"]
    end

    subgraph External["External Services"]
        YouTube["YouTube embeds (videos)"]
        Links["Google Maps / tel: / wa.me links"]
        CamAPI["Camera API (browser, doctor-only)"]
    end

    subgraph PhaseD["PHASE D — PLANNED (not built yet)"]
        Cloud["Google Drive / Supabase Storage<br/>Cloud records • Multi-device sync<br/>Server-side Admin login<br/>Needs: Sakshi's Drive guide • Doctor's account • Separate scope / price"]
    end

    Patient --> Frontend
    Doctor --> Frontend
    Browser --> Frontend
    Frontend -->|reads / writes| LocalData
    Frontend -->|fallback when empty| SampleData
    Frontend -->|embeds / links| External
    Frontend -.->|future| PhaseD
```

Patient views the site, the Next.js frontend reads sample data from `data/doctor.ts` and overrides it with local edits from Dexie/IndexedDB. The doctor logs in at `/admin` and edits content, photos, videos and records — saved in this browser only. Cloud (Google Drive / Supabase) is planned as Phase D, not built yet.

## Tech stack

- Next.js App Router and TypeScript
- Tailwind CSS
- Dexie with browser IndexedDB for local media
- PWA manifest and service worker for offline list pages
- YouTube embeds for treatment and learning videos

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Edit doctor information

Edit doctor, treatment, and learning-guide content only in `data/doctor.ts`.

## Admin and media

Open `/admin` directly. The temporary password is `admin123` (**TEMP — change before giving access to the doctor**).

- Add a photo by choosing an image, reviewing its preview, then saving.
- Add a video by entering a title and YouTube link.
- Delete an item from the existing media list.
- Edit any testimonial, award, innovation card or media item from Admin.

Photos are stored locally in this browser's IndexedDB. They are not uploaded or shared between devices. Videos are YouTube links only and require internet. The gallery reads from the same local browser database.

## Offline support

The service worker pre-caches Home, Treatments, and Learning Centre list pages. The offline notice explains that videos need internet. The app icon in `public/icons/icon.svg` is a placeholder and should be replaced with final clinic branding.

## Sample content

The doctor name, photo placeholders, awards, and testimonials are sample content until real information and photos arrive. Do not present the sample doctor details as real.

## Delivery scope

No deployment is included. There is no Supabase and no backend server. This delivery is code only.
