# Probe Salone Workflow: Nomination to Profile

1. **Nomination Submission:**
   - User logs in via Supabase.
   - User submits the "10 under 25" nomination form.
   - Data is stored in the `nominations` table in Supabase with status `pending`.

2. **Review Process:**
   - Admin reviews nominations in the Supabase Dashboard.
   - Evidence is verified.
   - If approved, status is changed to `approved`.

3. **Content Creation (Strapi):**
   - For approved builders, the admin creates a new `Profile` in the Strapi Admin Panel.
   - Strapi is used to manage the "Premium Storytelling" aspect (Rich text stories, high-quality media).
   - Set `isTenUnderTwentyFive` to true to feature them in that category.

4. **Public Display:**
   - The Next.js frontend fetches profiles from Strapi using the `fetchStrapi` utility.
   - Profiles are displayed on the `/profiles` page and the Home page teaser.
