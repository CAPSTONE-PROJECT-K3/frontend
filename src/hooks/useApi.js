import { useEffect, useState } from "react";
import api from "../services/api";
export default function useApi(path) {
  const [result, setResult] = useState({ data: null, meta: {} });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(path));
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    if (!path) { setLoading(false); return; }
    setLoading(true); setError("");
    api.get(path).then(({ data }) => { if (active) setResult({ ...data, path }); })
      .catch((err) => { if (active) { setResult({ data: null, meta: {} }); setError(err.response?.data?.message ?? err.message); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [path, revision]);
  useEffect(() => {
    if (!path?.startsWith("/notifications")) return;
    const changed = () => setRevision((value) => value + 1);
    window.addEventListener("notifications-changed", changed);
    return () => window.removeEventListener("notifications-changed", changed);
  }, [path]);
  return { ...result, data: result.path === path ? result.data : null, meta: result.path === path ? result.meta : {}, error, loading: loading || (!!path && result.path !== path && !error), reload: () => setRevision((value) => value + 1) };
}
