
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectForm from "../components/ProjectForm";
import { test, expect, vi } from "vitest";

test("submits form correctly", async () => {
  const addProject = vi.fn();

  render(<ProjectForm addProject={addProject} />);

  await userEvent.type(
    screen.getByPlaceholderText(/project title/i),
    "Test Project"
  );

  await userEvent.type(
    screen.getByPlaceholderText(/project description/i),
    "Description"
  );

  await userEvent.type(
    screen.getByPlaceholderText(/image url/i),
    "https://image.com"
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: /add project/i,
    })
  );

  expect(addProject).toHaveBeenCalled();
});