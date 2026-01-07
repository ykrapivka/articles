import React from 'react';
import { Typography, type TypographyProps } from '@mui/material';

interface HighlighterProps extends TypographyProps {
  text: string;
  highlight: string;
}

export const Highlighter: React.FC<HighlighterProps> = ({ text, highlight, ...props }) => {
  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const wordsFromQuery = highlight.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (wordsFromQuery.length === 0) {
    return <Typography {...props}>{text}</Typography>;
  }

  const pattern = new RegExp(`(${wordsFromQuery.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <Typography {...props}>
      {parts.map((part, index) => {
        const isMatch = wordsFromQuery.some(word => word.toLowerCase() === part.toLowerCase());
        return isMatch ? (
          <span key={index} style={{ backgroundColor: '#fff59d' }}>
            {part}
          </span>
        ) : (
          part
        );
      })}
    </Typography>
  );
};
