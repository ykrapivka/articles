import type { Article } from "../../../types/api.types";
import { ArticleCard } from "../ArticleCard/ArticleCard";
import Grid from '@mui/material/Grid';

interface ArticlesListProps {
    articles: Article[];
    highlight?: string;
}

export const ArticlesList = ({ articles, highlight = "" }: ArticlesListProps) => {
    return (
        <Grid
            container
            spacing={{ xs: 1, sm: 2, md: 3 }}
        >
            {articles.map((article) => (
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }} >
                    <ArticleCard key={article.id} article={article} highlight={highlight} />
                </Grid>
            ))}
        </Grid>
    );
};