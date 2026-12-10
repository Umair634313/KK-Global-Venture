# KK Global Ventures – website with login admin

Visitors see the website. You open **yourdomain.com/admin**, log in with your email and password, and change anything (text, pictures, colours, backgrounds, menu, jobs, news…). Enquiries and CVs sent from the website are saved in the admin under "Enquiries". There is no admin link anywhere on the public site.

## One-time setup (about 20 minutes)

### 1. Create the database (free)
1. Go to supabase.com, sign up, click **New project**. Choose a name, a strong database password, and a region near you.
2. When the project is ready, open **Authentication → Users → Add user → Create new user**. Enter *your* email and a strong password. Tick "Auto confirm user".
3. Open **Authentication → Sign In / Providers** and turn **OFF "Allow new users to sign up"**. (Important: nobody else must be able to create an account.)
4. Open `supabase/schema.sql` from this folder. Replace every `YOUR_ADMIN_EMAIL` with the same email from step 2. Paste it into **SQL Editor → New query → Run**.
5. Open **Project Settings → API**. Copy the **Project URL** and the **anon public** key.

### 2. Put the site online (free)
1. Create a free account at netlify.com (or vercel.com / pages.cloudflare.com) and connect this project (upload to GitHub, then "Import project").
   - Build command: `npm run build`   Publish folder: `dist`
2. In the host's settings add two **environment variables**:
   - `VITE_SUPABASE_URL` = your Project URL
   - `VITE_SUPABASE_ANON_KEY` = your anon public key
3. Deploy. Your site is live on a temporary address.

### 3. Connect your own domain
Buy a domain (for example kkglobalventures.com), then in the host's **Domain settings** add it and follow the DNS instructions.

### 4. First login
Go to `yourdomain.com/admin`, sign in, change things, press **Save changes**. Changes appear on the live site immediately.

## Backgrounds
Admin → **Backgrounds**. For the whole site, the home banner, page headers, counters, footer and each home-page section choose: default, solid colour, image or video. Use "overlay" to darken an image/video so text stays readable. Videos: MP4/WebM, up to 50 MB, 720p–1080p without sound works best. A sample night-drive video is already set as the home banner (`public/assets/hero.mp4`).

## Run on your own computer (optional)
```
npm install
cp .env.example .env     # then fill in the two values
npm run dev
```

## Good to know
- The login is protected by the database rules, not by hiding the page. Keep sign-ups turned off.
- Anyone can submit the website forms (that is the point). If you get spam, add Cloudflare Turnstile later.
- Photos are resized automatically before upload. Keep videos small so the site stays fast.
- New enquiries appear in Admin → Enquiries (no email alert yet).
