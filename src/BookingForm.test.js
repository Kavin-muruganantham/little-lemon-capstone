import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders booking form heading", () => {
  render(<BookingForm />);
  const heading = screen.getByText(/Reserve a Table/i);
  expect(heading).toBeInTheDocument();
});

test("shows error when submitting empty form", () => {
  render(<BookingForm />);
  const button = screen.getByText(/Book Table/i);
  fireEvent.click(button);
  expect(screen.getByText(/Please fill out all fields correctly./i)).toBeInTheDocument();
});
