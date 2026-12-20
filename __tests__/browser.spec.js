const fs = require("fs");
const vm = require("vm");

test("loading tabs as a browser script does not create a CommonJS exports global", () => {
  const script = fs.readFileSync(require.resolve("../sphinx_tabs/static/tabs"), "utf8");
  const browser = { addEventListener: jest.fn() };
  browser.window = browser;

  vm.runInNewContext(script, browser);

  expect(browser).not.toHaveProperty("exports");
});
