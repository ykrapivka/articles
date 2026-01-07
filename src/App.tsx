import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ArticlePage } from "./pages/ArticlePage";
import { useEffect } from "react";
import { UseArticles } from "./hooks/useArticles";
import { useLocation } from "react-router-dom";

export default function App() {
    const { filterQuery } = UseArticles();
    const { search, pathname } = useLocation(); 

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [search, pathname, filterQuery]);

    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/article/:id" element={<ArticlePage />} />
        </Routes>
    )
}
