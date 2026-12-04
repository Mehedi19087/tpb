import { useEffect, useState } from "react";

export function useNewsRequest(load) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!load) return;

    const controller = new AbortController();
    load(controller.signal).then((data) => {
      if (!controller.signal.aborted) setResult({ load, data });
    });
    return () => controller.abort();
  }, [load]);

  return result?.load === load ? result.data : null;
}
