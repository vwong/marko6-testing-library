import { render } from "@marko/testing-library";
import { describe, expect, it } from "vitest";
import template from "./css.marko";

describe("<css/>", () => {
  it("applies css", async () => {
    const {  getByText, queryByText } = await render(template, {});

    expect(getByText("visible text")).toBeDefined();
    expect(queryByText("hidden text")).toBeNull();
  });
});
