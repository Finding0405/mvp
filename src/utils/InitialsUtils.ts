/**
 * Used to display initials in image
 *
 * @author Pooja Soni
 *
 */

export const getInitials = (name: string) => {
  if (!name) {
    return "";
  }
  const firstLetters = name
    .split(/\s/)
    .reduce((response, word) => (response += word.slice(0, 1)), "");
  const length = firstLetters.length;
  if (firstLetters && length > 1) {
    return firstLetters.slice(0, 1) + firstLetters.slice(length - 1, length);
  }
  return firstLetters || "";
};
