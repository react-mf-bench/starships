import { useEffect, useState } from "react";
import { forkJoin } from "rxjs";
import { fetchWithCache } from "@react-mf/api";

// Resolves a list of pilot ids to people records in one parallel batch.
export function usePilots(pilotIds) {
  const [pilots, setPilots] = useState([]);

  useEffect(() => {
    if (!pilotIds || pilotIds.length === 0) {
      setPilots([]);
      return;
    }
    const subscription = forkJoin(
      pilotIds.map((id) => fetchWithCache(`people/${id}/`))
    ).subscribe((people) => setPilots(people));
    return () => subscription.unsubscribe();
  }, [pilotIds]);

  return pilots;
}
