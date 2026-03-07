import { fireEvent, render } from "@marko/testing-library";
import { describe, expect, it } from "vitest";
import template from "./events.marko";

describe("<events/>", () => {
  it("can be dismissed", async () => {
    const { getByLabelText, getByText, queryByText } = await render(template, {
      messages: ["hello"],
    });
    const dismiss = getByLabelText("Dismiss");

    expect(getByText("hello")).toBeInTheDocument();

    await fireEvent.click(dismiss);

    expect(queryByText("hello")).toBeNull();
  });
});
