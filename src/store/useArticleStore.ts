import { create } from "zustand";
import type { ArticleStore } from "../types/stote.types";
import type { ApiResult } from "../types/api.types";

const API_URL = "https://api.spaceflightnewsapi.net/v4/blogs?limit=20";

export const useArticleStore = create<ArticleStore>((set) => ({
    articles: [],
    loading: false,
    error: null,
    filterQuery: "",
    setQuery: (query: string) => set({ filterQuery: query }),
    fetchArticles: async () => {
        try {
            set({ loading: true, error: null });
            const response = await fetch(API_URL);
            const data: ApiResult = await response.json();
            set({ articles: data.results });
        } catch (error) {
            set({ error: "Failed to fetch articles" });
        } finally {
            set({ loading: false });
        }
    },
}))