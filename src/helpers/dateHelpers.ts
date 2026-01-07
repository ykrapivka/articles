export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const day = date.getDate();
  const suffix = ["th", "st", "nd", "rd"][
    (day > 3 && day < 21) || day % 10 > 3 ? 0 : day % 10
  ];

  return `${date.toLocaleString("en-US", { month: "long" })} ${day}${suffix}, ${date.getFullYear()}`;
};
