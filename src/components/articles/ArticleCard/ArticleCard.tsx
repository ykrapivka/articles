import { Card } from "@mui/material";
import type { Article } from "../../../types/api.types";
import styles from "./ArticleCard.module.scss";
import { descriptionTruncator } from "../../../helpers/textHelpers";

import { formatDate } from "../../../helpers/dateHelpers";
import { Link, useNavigate } from "react-router-dom";
import { Highlighter } from "../../ui/Highlighter/Highlighter";
import { ImageLoader } from "../../ui/ImageLoader/ImageLoader";

interface ArticleCardProps {
    article: Article;
    highlight?: string;
}

export const ArticleCard = ({ article, highlight = "" }: ArticleCardProps) => {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/article/${article.id}`);
    };

    return (
        <Card onClick={handleCardClick} className={styles.card}>
            <ImageLoader className={styles.card__image} src={article.image_url} alt={article.title} skeletonHeight={217} />
            <Highlighter className={styles.card__date} text={formatDate(article.published_at)} highlight="" />
            <Highlighter className={styles.card__title} variant="h2" text={article.title} highlight={highlight} />
            <Highlighter className={styles.card__description} variant="body1" text={descriptionTruncator(article.summary)} highlight={highlight} />
            <Link className={styles.card__link} to={`/article/${article.id}`}>Read more</Link>
        </Card>
    );
};