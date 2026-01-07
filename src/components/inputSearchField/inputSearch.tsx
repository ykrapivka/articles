import { Search } from "@mui/icons-material";
import { UseArticles } from "../../hooks/useArticles";
import styles from "./inputSearch.module.scss";

export const InputSearch = () => {
  const { filterQuery, setQuery } = UseArticles();

  return (
    <div className={styles.container}>
      <label className={styles.label}>Filter by keywords</label>
      <div className={styles.inputWrapper}>
        <Search className={styles.icon} />
        <input
          className={styles.input}
          value={filterQuery}
          placeholder="Enter a keyword"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
    </div>
  );
};