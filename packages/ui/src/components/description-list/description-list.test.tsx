import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { DescriptionList } from "./description-list";
it("pairs terms with their descriptions", () => {
  render(<DescriptionList items={[{ term: "Package", value: "react" }]} />);
  expect(screen.getByRole("term").textContent).toBe("Package");
  expect(screen.getByRole("definition").textContent).toBe("react");
});
