import { useEffect } from "react";
import { useArticleStore } from "../store/useArticleStore";
import { useShallow } from "zustand/shallow";

export const UseArticles = () => {
    const { articles, loading, error, fetchArticles, filterQuery, setQuery } = useArticleStore(
        useShallow((state) => ({
            articles: state.articles,
            loading: state.loading,
            error: state.error,
            fetchArticles: state.fetchArticles,
            filterQuery: state.filterQuery,
            setQuery: state.setQuery
        }))
    );

    useEffect(() => {
        if (!articles.length) {
            fetchArticles();
        }
    }, [articles.length]);

    return { articles, loading, error, filterQuery, setQuery };
}