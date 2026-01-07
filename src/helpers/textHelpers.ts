export const descriptionTruncator = (text: string) => {
    if (text.length <= 100) {
        return text;
    }
    return text.slice(0, 100) + "...";
};

export const transformString = (string: string) => string.trim().toLowerCase().split(/\s+/);

export const findOcurrences = (titles: string[], summary: string[], query: string[]) => {
    let count = 0;
    query.forEach((char) => {
        if (titles.includes(char)) count += 10;
        if (summary.includes(char)) count += 1;
    });
    return count;
}