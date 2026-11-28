import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Glossary from "@/pages/glossary";

describe("Glossary", () => {
  it("renders the aircraft logbook and FDTL definitions", () => {
    render(
      <MemoryRouter initialEntries={["/glossary"]}>
        <Glossary />
      </MemoryRouter>,
    );

    expect(screen.getByText("Aircraft Logbook")).toBeInTheDocument();
    expect(screen.getByText("Flight Duty Time Limitations")).toBeInTheDocument();
    expect(screen.getByText(/\(FDTL\)/)).toBeInTheDocument();
    expect(document.querySelector('time[datetime="2026-11-28"]')).toBeInTheDocument();
  });
});
