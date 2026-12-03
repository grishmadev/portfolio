import { z } from "astro/zod";


const ExperienceSchema = z.object({
  image: z.optional(z.string()),
  title: z.string(),
  description: z.string(),
  start: z.string(),
  end: z.string()
});

const ProjectSchema = z.object({
  image: z.optional(z.string()),
  title: z.string(),
  description: z.string(),
  link: z.string(),
  stack: z.array(z.string()),
})

const BlogSchema = z.object({
  title: z.string(),
  image: z.optional(z.string()),
  date: z.string(),
  summary: z.string(),
});


export const types = { ExperienceSchema, ProjectSchema, BlogSchema };

// time is in milliseconds
export function processDuration(time: number): string {
  if (time > 1000) return (time / 1000).toFixed(2) + 's';
  else return time + 'ms';
}

export function processSize(bytes: number): string {
  let size: string;
  let one_mb = 1024 * 1024;
  if (bytes > one_mb) size = (bytes / one_mb).toFixed(2) + 'MB';
  else if (bytes > 1024) size = (bytes / 1024).toFixed(2) + 'KB';
  else size = bytes + 'Bytes';
  return size;
}

const VISITOR_KEY = 'portfolio_visitor_id';

export function getVisitorId(): string {
  let id = localStorage.getItem(VISITOR_KEY);

  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }

  return id;
}

export function getBlogSlug(id: string): string {
  return id
    .replace(/^src\/content\/blogs\//, "")
    .replace(/\.md$/, "");
}