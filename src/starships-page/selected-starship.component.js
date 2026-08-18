import React from "react";
import { Button } from "@react-mf/styleguide";
import { toggleFavorite } from "@react-mf/favorites";
import { useFetchWithCache } from "../hooks/use-fetch-with-cache.js";
import { usePilots } from "../hooks/use-pilots.js";

export default function SelectedStarship({ id }) {
  const { loading, data: ship } = useFetchWithCache(`starships/${id}/`);
  const pilots = usePilots(ship ? ship.pilots : null);

  if (loading || !ship) {
    return <div style={{ marginLeft: "2rem" }}>Loading starship...</div>;
  }

  return (
    <div style={{ marginLeft: "2rem" }}>
      <h2>{ship.name}</h2>
      <dl>
        <dt>Class</dt>
        <dd>{ship.starship_class}</dd>
        <dt>Manufacturer</dt>
        <dd>{ship.manufacturer}</dd>
        <dt>Crew</dt>
        <dd>{ship.crew}</dd>
        <dt>Hyperdrive rating</dt>
        <dd>{ship.hyperdrive_rating}</dd>
        <dt>Pilots</dt>
        <dd>
          {pilots.length > 0
            ? pilots.map((pilot) => pilot.name).join(", ")
            : "None on record"}
        </dd>
      </dl>
      <Button
        onClick={() =>
          toggleFavorite({ type: "starship", id: ship.id, name: ship.name })
        }
      >
        Toggle favorite
      </Button>
    </div>
  );
}
