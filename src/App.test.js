import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the welcome screen", () => {
  render(<App />);

  expect(screen.getByRole("banner")).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /react playground home/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /hello, react/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /show greeting/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /counter playground/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /add one/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /reset/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /learn react/i })).toBeInTheDocument();
});
