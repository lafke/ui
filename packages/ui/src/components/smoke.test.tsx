import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionItem,
  Avatar,
  AvatarGroup,
  Banner,
  Breadcrumb,
  Calendar,
  Card,
  CardTitle,
  Checkbox,
  Chip,
  CodeBlock,
  ColorPickerField,
  DataTable,
  EmptyState,
  FileUpload,
  FormLabel,
  IconButton,
  KeyboardKey,
  ListItem,
  NumberInput,
  OtpInput,
  Pagination,
  PasswordField,
  Progress,
  Radio,
  RadioGroup,
  Rating,
  ResizablePanels,
  SearchField,
  SegmentedControl,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Statistic,
  Stepper,
  Switch,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
  Textarea,
  TimePickerField,
  Timeline,
  ToggleButton,
  TreeView,
} from "..";

describe("form controls", () => {
  it("Checkbox toggles and exposes its state", () => {
    const onChange = vi.fn();
    render(<Checkbox label="Remember" onCheckedChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Remember" });
    fireEvent.click(box);
    expect(onChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it("Radio group has labelled radios", () => {
    render(
      <RadioGroup defaultValue="a" aria-label="Choice">
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>,
    );
    expect(screen.getAllByRole("radio")).toHaveLength(2);
  });

  it("Switch has role switch", () => {
    render(<Switch label="Auto scans" />);
    expect(screen.getByRole("switch", { name: "Auto scans" })).toBeTruthy();
  });

  it("PasswordField toggles visibility", () => {
    render(<PasswordField label="Password" />);
    const input = screen.getByLabelText("Password");
    expect(input.getAttribute("type")).toBe("password");
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input.getAttribute("type")).toBe("text");
  });

  it("Textarea, Select, NumberInput, OtpInput render labelled controls", () => {
    const { container } = render(
      <>
        <Textarea label="Description" />
        <Select label="Branch" options={[{ value: "main", label: "main" }]} />
        <NumberInput label="Interval" defaultValue={24} />
        <OtpInput label="Code" length={4} />
        <TimePickerField label="Time" />
        <ColorPickerField label="Accent" />
      </>,
    );
    expect(screen.getByLabelText("Description")).toBeTruthy();
    expect(screen.getByText("Branch")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Description" })).toBeTruthy();
    expect(container.querySelectorAll(".lafke-otp__cell")).toHaveLength(4);
    expect(screen.getByDisplayValue("#0057F5")).toBeTruthy();
  });

  it("Rating changes with the arrow keys", () => {
    const onValueChange = vi.fn();
    render(<Rating aria-label="Rate" defaultValue={2} onValueChange={onValueChange} />);
    fireEvent.keyDown(screen.getByRole("slider", { name: "Rate" }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(3);
  });

  it("Rating can show hearts instead of stars", () => {
    const { container } = render(<Rating aria-label="Love it" icon="heart" defaultValue={2} />);
    expect(container.querySelector(".lucide-heart")).toBeTruthy();
    expect(container.querySelector(".lucide-star")).toBeNull();
    expect(screen.getByRole("slider", { name: "Love it" }).getAttribute("aria-valuenow")).toBe("2");
  });

  it("Slider and ToggleButton render", () => {
    render(
      <>
        <Slider label="Threshold" defaultValue={60} />
        <ToggleButton aria-label="Bold">B</ToggleButton>
      </>,
    );
    expect(screen.getByRole("slider")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Bold" })).toBeTruthy();
  });

  it("FormLabel marks required fields and hints", () => {
    render(
      <FormLabel required optional={false} description="Hint">
        Name
      </FormLabel>,
    );
    expect(screen.getByText("Hint")).toBeTruthy();
  });

  it("IconButton needs and keeps its accessible name", () => {
    render(<IconButton aria-label="Add">+</IconButton>);
    expect(screen.getByRole("button", { name: "Add" })).toBeTruthy();
  });
});

describe("navigation", () => {
  it("Tabs switch panels", () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <Tab value="a">One</Tab>
          <Tab value="b">Two</Tab>
        </TabsList>
        <TabPanel value="a">Panel A</TabPanel>
        <TabPanel value="b">Panel B</TabPanel>
      </Tabs>,
    );
    expect(screen.getByText("Panel A")).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Two" }));
    expect(screen.getByText("Panel B")).toBeTruthy();
  });

  it("keeps a single accessible label and a single rich child when switching segments", () => {
    render(
      <SegmentedControl
        aria-label="View"
        options={[
          { value: "a", label: "Overview" },
          { value: "b", label: <span id="rich-label">Details</span> },
        ]}
      />,
    );
    const child = document.getElementById("rich-label");
    expect(document.querySelectorAll("#rich-label")).toHaveLength(1);
    fireEvent.click(screen.getByRole("tab", { name: "Details" }));
    expect(document.getElementById("rich-label")).toBe(child);
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe(
      "false",
    );
  });

  it("SegmentedControl reports the chosen value", () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="View"
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("Breadcrumb collapses the middle and marks the current page", () => {
    render(
      <Breadcrumb
        maxItems={3}
        items={[{ label: "Home" }, { label: "A" }, { label: "B" }, { label: "C" }]}
      />,
    );
    expect(screen.getByText("…")).toBeTruthy();
    expect(screen.getByText("C").getAttribute("aria-current")).toBe("page");
    expect(screen.queryByText("A")).toBeNull();
  });

  it("Pagination disables the first previous and calls back", () => {
    const onPageChange = vi.fn();
    render(<Pagination page={1} pageCount={9} onPageChange={onPageChange} />);
    expect(
      (screen.getByRole("button", { name: "Previous page" }) as HTMLButtonElement).disabled,
    ).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("Stepper marks the current step", () => {
    render(<Stepper steps={["One", "Two", "Three"]} current={1} />);
    expect(screen.getByText("Two").closest("li")?.getAttribute("aria-current")).toBe("step");
  });

  it("TreeView expands a branch and selects a leaf", () => {
    const onSelect = vi.fn();
    render(
      <TreeView
        aria-label="Files"
        onSelect={onSelect}
        nodes={[{ id: "web", label: "website", children: [{ id: "pkg", label: "package.json" }] }]}
      />,
    );
    fireEvent.click(screen.getByText("website"));
    fireEvent.click(screen.getByText("package.json"));
    expect(onSelect).toHaveBeenCalledWith("pkg");
  });
});

describe("display", () => {
  it("Accordion opens a panel", () => {
    render(
      <Accordion>
        <AccordionItem value="q" title="Question">
          Answer
        </AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Question" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  it("Accordion keeps several items open only when multiple is set", () => {
    function open(multiple: boolean) {
      const { unmount } = render(
        <Accordion multiple={multiple} variant="minimal" bordered={false}>
          <AccordionItem value="a" title="One">
            A
          </AccordionItem>
          <AccordionItem value="b" title="Two">
            B
          </AccordionItem>
        </Accordion>,
      );
      fireEvent.click(screen.getByRole("button", { name: "One" }));
      fireEvent.click(screen.getByRole("button", { name: "Two" }));
      const expanded = screen
        .getAllByRole("button")
        .filter((button) => button.getAttribute("aria-expanded") === "true").length;
      unmount();
      return expanded;
    }
    expect(open(false)).toBe(1);
    expect(open(true)).toBe(2);
  });

  it("Calendar selects a day and a range", () => {
    const onValueChange = vi.fn();
    render(
      <Calendar mode="range" defaultMonth={new Date(2026, 5, 1)} onValueChange={onValueChange} />,
    );
    fireEvent.click(screen.getByRole("gridcell", { name: /June 15, 2026/ }));
    fireEvent.click(screen.getByRole("gridcell", { name: /June 20, 2026/ }));
    const last = onValueChange.mock.calls.at(-1)?.[0] as { from: Date; to: Date };
    expect(last.from.getDate()).toBe(15);
    expect(last.to.getDate()).toBe(20);
  });

  it("DataTable sorts through the header button and shows the empty message", () => {
    const onSortChange = vi.fn();
    const { rerender } = render(
      <DataTable
        columns={[{ key: "name", header: "Project", sortable: true }]}
        rows={[{ name: "Website" }]}
        getRowId={(row) => row.name}
        onSortChange={onSortChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Project" }));
    expect(onSortChange).toHaveBeenCalledWith({ key: "name", direction: "asc" });
    rerender(
      <DataTable
        columns={[{ key: "name", header: "Project" }]}
        rows={[]}
        getRowId={() => ""}
        emptyMessage="No projects found"
      />,
    );
    expect(screen.getByText("No projects found")).toBeTruthy();
  });

  it("Avatar shows initials and AvatarGroup counts the rest", () => {
    render(
      <>
        <Avatar name="Aki Kato" status="online" />
        <AvatarGroup names={["A B", "C D", "E F", "G H", "I J"]} />
      </>,
    );
    expect(screen.getByText("AK")).toBeTruthy();
    expect(screen.getByRole("img", { name: "2 more" })).toBeTruthy();
  });

  it("Progress reports its value", () => {
    render(<Progress value={50} label="Analyzing" showValue />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50");
    expect(screen.getByText("50%")).toBeTruthy();
  });

  it("small presentational pieces render", () => {
    render(
      <>
        <Banner title="Heads up" tone="warning" />
        <Chip onRemove={() => {}}>JavaScript</Chip>
        <EmptyState title="No projects yet" />
        <Separator label="OR" />
        <Skeleton type="text" />
        <Spinner />
        <Statistic label="Score" value="94" trend="up" change="12%" />
        <Timeline items={[{ title: "Files uploaded", time: "09:30" }]} />
        <KeyboardKey>K</KeyboardKey>
        <Card>
          <CardTitle>Title</CardTitle>
        </Card>
        <ListItem title="Lafke website" leading="Lafke website" />
        <SearchField aria-label="Search" shortcut="/" />
        <ResizablePanels first="Sidebar" second="Main" />
      </>,
    );
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Remove JavaScript" })).toBeTruthy();
    expect(screen.getAllByRole("separator").length).toBeGreaterThanOrEqual(2);
  });

  it("KeyboardKey takes a size and can drop its border", () => {
    render(
      <KeyboardKey size="large" bordered={false}>
        K
      </KeyboardKey>,
    );
    const key = screen.getByText("K");
    expect(key.getAttribute("data-size")).toBe("large");
    expect(key.hasAttribute("data-bordered")).toBe(false);
  });

  it("SearchField with a palette opens it on click and shows the hotkey", async () => {
    render(
      <SearchField
        aria-label="Search"
        placeholder="Search docs…"
        palette={{ commands: [{ id: "a", label: "Create project" }], hotkey: "ctrl+k" }}
      />,
    );
    const field = screen.getByRole("button", { name: "Search" });
    expect(field.textContent).toContain("Search docs…");
    expect(field.textContent).toContain("Ctrl K");
    expect(screen.queryByRole("combobox")).toBeNull();
    fireEvent.click(field);
    expect(await screen.findByRole("combobox")).toBeTruthy();
  });

  it("CodeBlock shows the code and a copy button", () => {
    render(<CodeBlock language="Shell" code="lafke scan ." />);
    expect(screen.getByText("lafke scan .")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy code" })).toBeTruthy();
  });

  it("CodeBlock inline can drop the shell prompt", () => {
    const { rerender } = render(<CodeBlock inline code="npm install lodash" />);
    expect(screen.getByText("$")).toBeTruthy();
    rerender(<CodeBlock inline prompt={false} code="npm install lodash" />);
    expect(screen.queryByText("$")).toBeNull();
  });

  it("FileUpload forwards chosen files", () => {
    const onFiles = vi.fn();
    const { container } = render(<FileUpload onFiles={onFiles} hint="ZIP up to 10 MB" />);
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["x"], "a.zip");
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledWith([file]);
  });
});
