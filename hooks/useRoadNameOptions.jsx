// hooks/useRoadNameOptions.js
import { useState, useEffect } from "react";
import { getCrowdRoadNameFunctions } from "../api/saga";

// Cache di luar komponen — persist selama session/tab terbuka
let cachedOptions = null;
let pendingRequest = null;

export const useRoadNameOptions = () => {
  const [options, setOptions] = useState(cachedOptions ?? []);
  const [isLoadingRoad, setIsLoading] = useState(!cachedOptions);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedOptions) {
      setOptions(cachedOptions);
      setIsLoading(false);
      return;
    }

    const fetchRoadNames = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Kalau ada request lain yang sedang jalan, ikut nunggu itu aja
        // (mencegah 5 halaman fetch bersamaan kalau mount hampir barengan)
        if (!pendingRequest) {
          pendingRequest = getCrowdRoadNameFunctions();
        }
        const result = await pendingRequest;
        const names = result?.data?.road_names ?? [];
        const mapped = names.map((name) => ({ value: name, label: name }));

        cachedOptions = mapped;
        setOptions(mapped);
      } catch (err) {
        console.error("Error fetching road names:", err);
        setError(err);
      } finally {
        setIsLoading(false);
        pendingRequest = null;
      }
    };

    fetchRoadNames();
  }, []);

  return { options, isLoadingRoad, error };
};
