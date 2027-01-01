import { defineCollection, z } from "astro:content"

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
})

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    draft: z.boolean().optional(),
    order: z.number(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    demoUrl: z.string().optional(),
    demoLabel: z.string().optional(),
    repoUrl: z.string().optional(),
    downloadUrl: z.string().optional(),
    downloadLabel: z.string().optional(),
    video: z.string().optional(),
    videoLabel: z.string().optional(),
  }),
})

export const collections = { work, projects }
