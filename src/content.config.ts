import { defineCollection } from 'astro:content';
import { types } from '@scripts/utils';
import { glob } from "astro/loaders";


const blogs = defineCollection({ loader: glob({ pattern: "./src/content/blogs/*.md" }), schema: types.BlogSchema });

const projects = defineCollection({
    loader: glob({ pattern: "./src/content/projects/*.md" }),
    schema: types.ProjectSchema
});

export const collections = { blogs, projects };