import { expect, test } from "../../pages/fixture.js";
import nodepath from "node:path";
import fs from "fs-extra/esm";
import { configFolderPath, e2ePath, testName } from "./config.js";

const __dirname = import.meta.dirname;

test.describe.configure({ mode: "serial" });

const resetFiles = () => {
  fs.removeSync(configFolderPath);
  fs.copySync(nodepath.join(e2ePath, "config"), configFolderPath);
  fs.copySync(
    nodepath.join(__dirname, "lastPlayed.json"),
    nodepath.join(configFolderPath, ".emuze", "data", "lastPlayed.json"),
  );
};

test.beforeAll(async () => {
  resetFiles();
});

test.beforeEach(async ({ libraryPage }) => {
  await libraryPage.goto(testName);
});

test("Should show last played", async ({ page, libraryPage }) => {
  await expect(page.getByRole("heading", { name: "emuze" })).toBeVisible();
  const title = await page.title();
  expect(title).toBe("emuze");
  await libraryPage.expectIsLastPlayed();

  await expect(page).toHaveScreenshot();
});

test("Should switch to another system via click", async ({ libraryPage }) => {
  await libraryPage.goToSystemViaClick(
    "Sega Master System",
    "Sonic the Hedgehog",
  );

  await libraryPage.goToLastPlayed();
});

test("Should switch to another system via key down", async ({
  libraryPage,
}) => {
  await libraryPage.expectIsLastPlayed();
  await libraryPage.press("ArrowDown");

  await libraryPage.expectIsInitialSystem();

  await libraryPage.goToLastPlayed();
});

test("Should open settings via keyboard", async ({
  libraryPage,
  settingsPage,
}) => {
  await settingsPage.openSettingsViaKeyboard(settingsPage.generalPage.name);
  await expect(settingsPage.page).toHaveScreenshot();

  await libraryPage.press("ArrowDown");

  await settingsPage.expectIsSubPage(settingsPage.appearancePage.name);

  await libraryPage.press("ArrowRight");
  await expect(settingsPage.appearancePage.fullscreen).toBeFocused();

  await settingsPage.closeSettingsViaKeyboard();

  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Super Mario Land");

  await settingsPage.openSettingsViaKeyboard("Game Boy");
  await expect(settingsPage.page).toHaveScreenshot();

  await settingsPage.closeSettingsViaKeyboard();
});

test("Should check if focus history is valid after settings closed", async ({
  libraryPage,
}) => {
  await libraryPage.expectIsLastPlayed();

  await libraryPage.press("ArrowDown");

  await libraryPage.expectIsInitialSystem();
});

test("import all", async ({ page, libraryPage, settingsPage }) => {
  const playstationSystemName = "Playstation";
  const playstationLink = page.getByRole("link", {
    name: playstationSystemName,
  });

  await expect(playstationLink).not.toBeVisible();

  await libraryPage.expectIsLastPlayed();

  await settingsPage.openSettingsViaClick(settingsPage.generalPage.name);
  await settingsPage.generalPage.importAllButton.click();
  await settingsPage.closeSettingsViaClick();

  await libraryPage.expectIsLastPlayed();
  await expect(playstationLink).toBeVisible();

  await libraryPage.goToSystemViaClick(playstationSystemName);
});

test("import all with cleanup", async ({ page, libraryPage, settingsPage }) => {
  resetFiles();
  await libraryPage.goto(testName);
  await libraryPage.expectIsLastPlayed();

  const pspSystemName = "Sony PSP";
  const pspLink = page.getByRole("link", {
    name: pspSystemName,
  });
  const pspGame = "Little Big Planet";

  await expect(pspLink).toBeVisible();
  await expect(page.getByRole("radio", { name: pspGame })).toBeVisible();

  await settingsPage.openSettingsViaClick(settingsPage.generalPage.name, true);
  await libraryPage.press("i");
  await settingsPage.closeSettingsViaClick(true);

  await libraryPage.expectIsLastPlayed();

  await expect(pspLink).not.toBeVisible();
  await expect(page.getByRole("radio", { name: pspGame })).not.toBeVisible();
});

// TODO: open system without roms and import -> last played will be opened and roms from this systems are removed from last played

test("game versions", async ({ libraryPage }) => {
  await libraryPage.expectIsLastPlayed();
  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Super Mario Land");
  await libraryPage.press("Enter");

  await libraryPage.gameVersionsPage.testGameVersionsPage();
  await libraryPage.expectIsLastPlayed();
});
