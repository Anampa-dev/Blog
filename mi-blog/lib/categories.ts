import data from "@/content/categories.json";

export type Category = { slug: string; name: string; description: string };
export const categories = data as Category[];
export const getCategory = (slug?: string) => categories.find((c) => c.slug === slug);
