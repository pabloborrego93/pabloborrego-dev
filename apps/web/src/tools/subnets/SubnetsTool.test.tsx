// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { SubnetsTool } from "./SubnetsTool";

const setup = () => {
  const user = userEvent.setup();
  render(<SubnetsTool />);
  return user;
};
const region = (name: string) => within(screen.getByRole("region", { name }));
const map = () => region("Map of the network");
const block = (name: string) => map().getByRole("button", { name });
const current = () => screen.getByRole("status").textContent;
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name });
const network = () => screen.getByLabelText<HTMLInputElement>("Network");

test("selects from the map and from the list", async () => {
  const user = setup();
  await user.click(block("10.0.0.0/18, private-a"));
  expect(current()).toContain("10.0.0.0/18 10.0.0.0 – 10.0.63.255");
  expect(current()).toContain("16,379 usable addresses, 5 reserved by AWS");
  await user.click(
    region("Subnets").getByRole("button", { name: /10\.0\.240\.0\/20/ }),
  );
  expect(block("10.0.240.0/20, free").ariaPressed).toBe("true");
  expect(block("10.0.0.0/18, private-a").ariaPressed).toBe("false");
  expect(current()).toContain("10.0.240.0 – 10.0.255.255");
});

test("splits, names and undoes with the keyboard alone", async () => {
  const user = setup();
  block("10.0.240.0/20, free").focus();
  await user.keyboard("{Enter}");
  await user.tab();
  expect(document.activeElement).toBe(button("Split in two"));
  await user.keyboard("{Enter}");
  expect(document.activeElement).toBe(button("Split in two"));
  expect(current()).toContain("10.0.240.0/21");
  await user.type(screen.getByLabelText("Name"), "base de datos ñ");
  expect(block("10.0.240.0/21, base de datos ñ")).toBeTruthy();
  await user.click(button("Undo"));
  await user.click(button("Undo"));
  expect(block("10.0.240.0/20, free")).toBeTruthy();
});

test("the focus goes to the map when a button disables itself", async () => {
  const user = setup();
  await user.click(block("10.0.0.0/18, private-a"));
  await user.click(button("Merge"));
  await user.click(button("Merge"));
  expect(button("Merge").disabled).toBe(true);
  expect(document.activeElement).toBe(block("10.0.0.0/16, private-a"));
});

test("explains a wrong network and offers the right one", async () => {
  const user = setup();
  await user.clear(network());
  await user.type(network(), "10.0.0.5/16");
  expect(
    screen.getByText("A /16 network cannot start at 10.0.0.5."),
  ).toBeTruthy();
  await user.click(button("Use 10.0.0.0/16"));
  expect(network().value).toBe("10.0.0.0/16");
  expect(network().ariaInvalid).not.toBe("true");
});

test("marks the sizes that AWS does not allow, only with its rules", async () => {
  const user = setup();
  await user.clear(network());
  await user.type(network(), "10.0.0.0/27");
  expect(current()).toContain("AWS only allows sizes from /16 to /28.");
  await user.click(screen.getByLabelText("AWS rules"));
  expect(current()).toMatch(/2 usable addresses$/);
});

test("a name is text, not HTML", async () => {
  const user = setup();
  await user.type(screen.getByLabelText("Name"), "<b>db</b>");
  expect(block("10.0.240.0/20, <b>db</b>").querySelector("b")).toBeNull();
});

test("copies the list", async () => {
  const user = setup();
  await user.click(button("Copy list"));
  expect(await navigator.clipboard.readText()).toMatch(
    /^10\.0\.0\.0\/18\tprivate-a\n/,
  );
});

test("the example is in the HTML, without style attributes", () => {
  const html = renderToString(<SubnetsTool />);
  expect(html).toContain("10.0.128.0/18");
  // The Content-Security-Policy blocks them.
  expect(html).not.toContain("style=");
});
