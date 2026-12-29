const DEFAULT_SIZE = 10;

/**
 * Runs findMany on a Prisma delegate.
 * - neither page nor size given: returns every matching record, pagination is null
 * - either one given: returns a single page (page is 0-based, size defaults to 10)
 */
const paginate = async (delegate, args, { page, size }) => {
  if (page === undefined && size === undefined) {
    return { data: await delegate.findMany(args), pagination: null };
  }

  const currentPage = page ?? 0;
  const take = size ?? DEFAULT_SIZE;

  const [data, totalRecords] = await Promise.all([
    delegate.findMany({ ...args, skip: currentPage * take, take }),
    delegate.count({ where: args.where }),
  ]);
  const totalPages = Math.ceil(totalRecords / take);

  return {
    data,
    pagination: {
      currentPage,
      size: take,
      totalRecords,
      totalPages,
      hasNextPage: currentPage + 1 < totalPages,
      hasPreviousPage: currentPage > 0,
    },
  };
};

module.exports = paginate;
