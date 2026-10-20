export function unwrap(response) {
  return response?.data?.data ?? response?.data;
}

export function unwrapList(response) {
  return {
    data: response?.data?.data ?? [],
    meta: response?.data?.meta ?? {},
  };
}
