// Checks that a Google Font exists, and finds the weights it offers, so a typo cannot break the site
const NAME = /^[A-Za-z0-9 ]{1,40}$/;
const WEIGHTS = ["400;500;600;700", "400;600;700", "400;700", ""];

export const validFontName = (name) => NAME.test(name.trim());

// Returns the query part Google accepts for this font, or null if it was not found
export async function checkGoogleFont(name) {
  const family = encodeURIComponent(name.trim()).replace(/%20/g, "+");

  for (const weights of WEIGHTS) {
    const query = weights ? `${family}:wght@${weights}` : family;

    try {
      const response = await fetch(
        `https://fonts.googleapis.com/css2?family=${query}&display=swap`
      );
      if (response.ok) return query;
    } catch {
      return null; // offline
    }
  }

  return null;
}
