# Probe Salone

A premium, data-informed storytelling platform built to inspire youth leadership, diaspora engagement, and investor confidence in Sierra Leone.

## Project Structure

- `frontend/`: Next.js 16 (App Router) with Tailwind CSS v4.
- `backend/`: Strapi 5 CMS for editorial content management.
- `supabase_schema.sql`: Database schema for Supabase (Auth & Nominations).

## Tech Stack

- **Frontend**: Next.js, Tailwind CSS, Lucide React, Framer Motion.
- **Backend**: Strapi CMS.
- **Database/Auth**: Supabase.
- **Email/Newsletter**: Resend.

## Setup

1. **Supabase**: Run the SQL in `supabase_schema.sql` in your Supabase project.
2. **Environment Variables**: Create `frontend/.env.local` based on the placeholder values provided.
3. **Strapi**: Run `npm install` and `npm run develop` in the `backend/` directory.
4. **Next.js**: Run `npm install` and `npm run dev` in the `frontend/` directory.

## Workflow

See `WORKFLOW.md` for details on the Nomination -> Review -> Profile process.
