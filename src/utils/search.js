// Prisma passes % and _ through to ILIKE as wildcards, so escape them.
const escapeLike = (text) => text.replace(/[\\%_]/g, '\\$&');

/**
 * Builds a case-insensitive filter where every word of the search text must
 * match at least one field, so "john doe" matches first_name + last_name.
 * `toConditions` receives the filter and returns the list of fields to check.
 */
const buildSearch = (search, toConditions) => {
  if (!search) return {};

  return {
    AND: search.split(/\s+/).map((word) => ({
      OR: toConditions({ contains: escapeLike(word), mode: 'insensitive' }),
    })),
  };
};

module.exports = buildSearch;
