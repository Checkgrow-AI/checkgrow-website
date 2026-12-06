/* Success stories have their own section: the listing at
   /growth-marketing-success-stories and every story under it. Kept apart
   from the story data so light links (header, footer, buttons) do not pull
   the articles into the client bundle.

   Until 5 December 2026 the stories lived in News (/news/<slug>,
   /news?category=success-stories); those URLs answer with a permanent
   redirect here (next.config.ts and src/proxy.ts), query string kept. */

export const STORIES_PATH = "/growth-marketing-success-stories";
export const storyPath = (slug: string) => `${STORIES_PATH}/${slug}`;
