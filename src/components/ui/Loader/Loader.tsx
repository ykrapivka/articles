import { Box, CircularProgress } from "@mui/material";
import styles from "./Loader.module.scss";

export const Loader = () => {
  return (
    <Box className={styles.loaderContainer}>
      <CircularProgress size={60} thickness={4} />
    </Box>
  );
};
