import type { Article } from "./api.types";

export type ArticleStore = {
    articles: Article[];
    loading: boolean;
    error: string | null;
    fetchArticles: () => Promise<void>;
    setQuery: (query: string) => void,
    filterQuery: string;
};