import { useEffect, useState } from "react";
import api from "../services/api";
export default function useApi(path) {
  const [result, setResult] = useState(null);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    if (!path) return;
    api.get(path).then(({ data }) => {
      if (active) setResult({ ...data, path, revision, error: "" });
    }).catch((err) => {
      if (active) setResult({ data: null, meta: {}, path, revision, error: err.response?.data?.message ?? err.message });
    });
    return () => { active = false; };
  }, [path, revision]);
  useEffect(() => {
    if (!path?.startsWith("/notifications")) return;
    const changed = () => setRevision((value) => value + 1);
    window.addEventListener("notifications-changed", changed);
    return () => window.removeEventListener("notifications-changed", changed);
  }, [path]);
  const current = !!path && result?.path === path && result.revision === revision;
  return {
    ...(current ? result : {}),
    data: current ? result.data : null,
    meta: current ? result.meta ?? {} : {},
    error: current ? result.error : "",
    loading: !!path && !current,
    reload: () => setRevision((value) => value + 1),
  };
}
