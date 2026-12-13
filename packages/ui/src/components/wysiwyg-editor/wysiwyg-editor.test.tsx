import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { isSafeHref, toHref } from "./link";
import { WysiwygEditor } from "./wysiwyg-editor";

afterEach(cleanup);

const textbox = () => screen.findByRole("textbox", { name: "Notes" });
const hidden = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('input[type="hidden"]')!;

describe("WysiwygEditor", () => {
  it("names the text box and the toolbar", async () => {
    render(<WysiwygEditor label="Notes" description="Shown on the finding." />);
    const box = await textbox();
    expect(box.getAttribute("aria-multiline")).toBe("true");
    const description = box.getAttribute("aria-describedby")!;
    expect(document.getElementById(description)?.textContent).toBe("Shown on the finding.");
    expect(screen.getByRole("toolbar", { name: "Formatting" })).toBeTruthy();
    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold.getAttribute("aria-pressed")).toBe("false");
    expect(bold.getAttribute("aria-keyshortcuts")).toBe("Control+B");
    // The name shows in a tooltip rather than the browser's own.
    expect(bold.hasAttribute("title")).toBe(false);
    expect(screen.getByRole("button", { name: "Undo" }).hasAttribute("aria-pressed")).toBe(false);
  });

  it("formats the text and reports the HTML", async () => {
    const change = vi.fn();
    render(<WysiwygEditor label="Notes" defaultValue="<p>Text</p>" onValueChange={change} />);
    await textbox();
    fireEvent.click(screen.getByRole("button", { name: "Heading 2" }));
    expect(change.mock.lastCall?.[0]).toContain("<h2>Text</h2>");
    const heading = screen.getByRole("button", { name: "Heading 2" });
    await waitFor(() => expect(heading.getAttribute("aria-pressed")).toBe("true"));
  });

  it("drops markup and addresses that can run script", async () => {
    const { container } = render(
      <WysiwygEditor
        label="Notes"
        name="notes"
        defaultValue={[
          '<p onclick="alert(1)" style="color:red">Safe<img src="x" onerror="alert(1)"></p>',
          "<script>alert(1)</script><iframe srcdoc='x'></iframe>",
          '<p><a href="javascript:alert(1)">one</a> <a href="java&#9;script:alert(1)">two</a>',
          ' <a href="data:text/html,x">three</a></p>',
          '<p><a href="https://lafke.dev" rel="opener" target="_self" class="x">four</a></p>',
        ].join("")}
      />,
    );
    const box = await textbox();
    await waitFor(() => expect(hidden(container).value).not.toBe(""));
    const html = hidden(container).value;
    expect(html).not.toMatch(/alert|script|iframe|<img|style|onclick|data:/);
    expect(box.querySelectorAll("a")).toHaveLength(1);
    expect(html).toContain(
      '<a target="_blank" rel="noopener noreferrer nofollow" href="https://lafke.dev">four</a>',
    );
  });

  it("follows the value of its owner", async () => {
    const change = vi.fn();
    const { rerender } = render(
      <WysiwygEditor label="Notes" value="<p>One</p>" onValueChange={change} />,
    );
    const box = await textbox();
    expect(box.textContent).toBe("One");
    rerender(<WysiwygEditor label="Notes" value="<p>Two</p>" onValueChange={change} />);
    await waitFor(() => expect(box.textContent).toBe("Two"));
    expect(change).not.toHaveBeenCalled();
  });

  it("submits an empty string for an empty document", async () => {
    const { container } = render(<WysiwygEditor label="Notes" name="notes" />);
    await textbox();
    expect(hidden(container).value).toBe("");
  });

  it("adds a link from the dialog and refuses a script", async () => {
    const change = vi.fn();
    const submit = vi.fn();
    render(
      <form onSubmit={submit}>
        <WysiwygEditor label="Notes" onValueChange={change} />
      </form>,
    );
    await textbox();
    fireEvent.click(screen.getByRole("button", { name: "Link" }));
    const address = await screen.findByRole("textbox", { name: "Link address" });
    fireEvent.change(address, { target: { value: "javascript:alert(1)" } });
    fireEvent.keyDown(address, { key: "Enter" });
    expect(screen.getByText("Enter a web or email address.")).toBeTruthy();
    expect(change).not.toHaveBeenCalled();
    fireEvent.change(address, { target: { value: "lafke.dev" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(change.mock.lastCall?.[0]).toContain('href="https://lafke.dev">lafke.dev</a>');
    expect(submit).not.toHaveBeenCalled();
  });

  it("opens the link dialog with the keyboard", async () => {
    render(<WysiwygEditor label="Notes" />);
    fireEvent.keyDown(await textbox(), { key: "k", ctrlKey: true });
    expect(await screen.findByRole("dialog", { name: "Link" })).toBeTruthy();
  });

  it("shows only the chosen tools", async () => {
    render(<WysiwygEditor label="Notes" toolbar={[["bold"]]} />);
    await textbox();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("cannot be edited when disabled or read only", async () => {
    const { rerender } = render(<WysiwygEditor label="Notes" disabled />);
    const box = await textbox();
    expect(box.getAttribute("contenteditable")).toBe("false");
    expect(box.getAttribute("aria-disabled")).toBe("true");
    const link = screen.getByRole("button", { name: "Link" });
    fireEvent.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(link.getAttribute("aria-disabled")).toBe("true");

    rerender(<WysiwygEditor label="Notes" readOnly />);
    await waitFor(() => expect(box.getAttribute("aria-readonly")).toBe("true"));
    expect(box.getAttribute("contenteditable")).toBe("false");
    expect(box.getAttribute("tabindex")).toBe("0");
    expect(box.hasAttribute("aria-disabled")).toBe(false);

    rerender(<WysiwygEditor label="Notes" />);
    await waitFor(() => expect(box.getAttribute("contenteditable")).toBe("true"));
  });
});

describe("link addresses", () => {
  it.each(["javascript:x", " JavaScript:x", "java\nscript:x", "data:text/html,x", "vbscript:x"])(
    "rejects %j",
    (href) => expect(isSafeHref(href)).toBe(false),
  );

  it("completes what was typed", () => {
    expect(toHref(" lafke.dev ")).toBe("https://lafke.dev");
    expect(toHref("localhost:3000")).toBe("https://localhost:3000");
    expect(toHref("team@lafke.dev")).toBe("mailto:team@lafke.dev");
    expect(toHref("/docs")).toBe("/docs");
    expect(toHref("two words")).toBeNull();
    expect(toHref("file:///etc/passwd")).toBeNull();
  });
});
