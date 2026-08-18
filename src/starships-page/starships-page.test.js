import React from "react";
import { render, screen } from "@testing-library/react";
import { of } from "rxjs";
import { fetchWithCache } from "@react-mf/api";
import StarshipsPage from "./starships-page.component.js";

jest.mock("@react-mf/api");
jest.mock("@react-mf/styleguide");
jest.mock("@react-mf/favorites");

describe("StarshipsPage", () => {
  it("renders the starship list from the api", async () => {
    fetchWithCache.mockReturnValue(
      of({ results: [{ id: "1", name: "X-wing" }], next: false })
    );
    render(<StarshipsPage />);
    expect(await screen.findByText("X-wing")).toBeInTheDocument();
  });
});
