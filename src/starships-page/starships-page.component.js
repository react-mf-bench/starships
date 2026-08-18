import React from "react";
import { useFetchWithCache } from "../hooks/use-fetch-with-cache.js";
import SelectedStarship from "./selected-starship.component.js";

export default function StarshipsPage() {
  const [selectedId, setSelectedId] = React.useState(null);
  const { loading, data, error } = useFetchWithCache("starships?page=1");

  if (loading) {
    return <div className="mt-16 ml-16">Loading starships...</div>;
  }
  if (error) {
    return <div className="mt-16 ml-16">Could not load starships.</div>;
  }

  return (
    <div className="mt-16 ml-16 flex">
      <ul style={{ listStyle: "none", padding: 0, minWidth: "16rem" }}>
        {data.results.map((ship) => (
          <li key={ship.id} style={{ marginBottom: "0.5rem" }}>
            <a
              href={`#${ship.id}`}
              onClick={(evt) => {
                evt.preventDefault();
                setSelectedId(ship.id);
              }}
            >
              {ship.name}
            </a>
          </li>
        ))}
      </ul>
      {selectedId && <SelectedStarship id={selectedId} />}
    </div>
  );
}
