export function unwrap(response) {
  return response?.data?.data ?? response?.data;
}

export function unwrapList(response) {
  return {
    data: response?.data?.data ?? [],
    meta: response?.data?.meta ?? {},
  };
}

export async function loadAllPages(load, params = {}) {
  const rows = [];
  let result;
  let page = 1;
  do {
    result = unwrapList(await load({ ...params, page, limit: 50 }));
    rows.push(...result.data);
    page += 1;
  } while (page <= (result.meta.total_pages ?? 1));
  return { data: rows, meta: result.meta };
}
