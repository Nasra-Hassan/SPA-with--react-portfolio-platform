import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SearchBar from "../components/SearchBar";

test("renders search input", () => {
  render(
    <SearchBar
      searchTerm=""
      setSearchTerm={() => {}}
    />
  );

  expect(
    screen.getByPlaceholderText(/search projects/i)
  ).toBeInTheDocument();
});