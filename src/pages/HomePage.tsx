import { ArticlesList } from "../components/articles/ArticlesList/ArticlesList";
import { UseArticles } from "../hooks/useArticles";
import { Loader } from "../components/ui/Loader/Loader";
import { Box, Pagination, Typography } from "@mui/material";
import { InputSearch } from "../components/inputSearchField/inputSearch";
import { findOcurrences, transformString } from "../helpers/textHelpers";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

export const HomePage = () => {
  const { articles, loading, error, filterQuery } = UseArticles();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(window.location.search);
  const currentPage = Number(searchParams.get('page')) || 1;
  const itemsPerPage = Number(searchParams.get('perPage')) || 5;
  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const filteredArticles = useMemo(() => {
    const queries = transformString(filterQuery);

    if (queries.join('').length === 0) {
      return articles;
    }

    const scoredArticles = articles.map(article => {
      const titles = transformString(article.title);
      const summary = transformString(article.summary);
      const score = findOcurrences(titles, summary, queries);
      return { article, score };
    });

    return scoredArticles
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.article);
  }, [articles, filterQuery]);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {

    const params = new URLSearchParams(searchParams);
    params.set('page', value.toString());
    navigate(`?${params.toString()}`);
  };

  const paginatedArticles = useMemo(() => {
    return filteredArticles.slice(firstItemIndex, lastItemIndex);
  }, [filteredArticles, firstItemIndex, lastItemIndex]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    if (filterQuery.trim() !== "") {
      params.set('page', '1');
      navigate(`?${params.toString()}`);
    } 
  }, [filterQuery]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <Box sx={{ p: 3 }}>
          <InputSearch />

          {filteredArticles.length === 0 && filterQuery !== "" ? (
            <Typography sx={{ mt: 2 }}>No articles found matching "{filterQuery}"</Typography>
          ) : (
            <ArticlesList articles={paginatedArticles} highlight={filterQuery} />
          )}

          <Pagination
            count={Math.ceil(filteredArticles.length / itemsPerPage)}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
            shape="rounded"
          />
        </Box>
      )}
    </>
  );
};