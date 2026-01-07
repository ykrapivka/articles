import { useParams, Link } from "react-router-dom";
import { UseArticles } from "../hooks/useArticles";
import { Typography, Container, Button, Box } from "@mui/material";

import { formatDate } from "../helpers/dateHelpers";
import { Loader } from "../components/ui/Loader/Loader";
import { ImageLoader } from "../components/ui/ImageLoader/ImageLoader";

export const ArticlePage = () => {
  const { id } = useParams<{ id: string }>();
  const { articles, loading, error } = UseArticles();

  const article = articles.find((a) => a.id === Number(id));

  if (loading) return <Loader />;
  if (error) return <Typography>Error: {error}</Typography>;
  if (!article) return <Typography>Article not found</Typography>;

  return (
    <Container sx={{ py: 4 }}>
      <Button component={Link} to="/" variant="contained" sx={{ mb: 2 }}>
        Back to Home
      </Button>
      <Typography variant="h3" component="h1" gutterBottom>
        {article.title}
      </Typography>
      <Box mb={2}>
        <ImageLoader
          src={article.image_url}
          alt={article.title}
          style={{ width: "100%", maxHeight: "500px", objectFit: "cover", borderRadius: "8px" }}
          skeletonHeight={400}
        />
      </Box>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Published: {formatDate(article.published_at)}
      </Typography>
      <Typography variant="body1" paragraph>
        {article.summary}
      </Typography>
      <Button href={article.url} target="_blank" variant="outlined" sx={{ mt: 2 }}>
        Read full source
      </Button>
    </Container>
  );
};
