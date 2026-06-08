import { useEffect, useState } from "react";
import type { AsyncState } from "../types/async";

export function useFetch<T>(url: string) {
  const [state, setState] = useState<AsyncState<T>>({ status: "idle" });

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setState({ status: "loading" });

      try {
        const response = await fetch(url);
        // TODO: Check response.ok here and map failed responses to ApiError.
        const data = (await response.json()) as T;

        if (isMounted) {
          setState({ status: "success", data });
        }
      } catch {
        if (isMounted) {
          setState({
            status: "error",
            error: { message: "Could not load data" },
          });
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return state;
}
