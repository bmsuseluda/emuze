import { expect, test } from "../../pages/fixture.js";
import nodepath from "node:path";
import fs from "fs-extra/esm";
import { configFolderPath, e2ePath, testName } from "./config.js";

test.describe.configure({ mode: "serial" });

const playstationSystemName = "Playstation";
const n64SystemName = "Nintendo 64";
const neogeoPocketColorSystemName = "Neo Geo Pocket Color";

const resetFiles = () => {
  fs.removeSync(configFolderPath);
  fs.copySync(nodepath.join(e2ePath, "config"), configFolderPath);
};

test.beforeAll(async () => {
  resetFiles();
});

test.beforeEach(async ({ libraryPage }) => {
  await libraryPage.goto(testName);
});

test("Should show initial system", async ({ page, libraryPage }) => {
  await expect(page.getByRole("heading", { name: "emuze" })).toBeVisible();
  const title = await page.title();
  expect(title).toBe("emuze");
  await libraryPage.expectIsInitialSystem();

  await expect(page).toHaveScreenshot();

  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Battletoads");
  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Beast Busters");

  await expect(page).toHaveScreenshot();

  await libraryPage.press("Backspace");
});

test("Should switch to another system via click", async ({ libraryPage }) => {
  await libraryPage.goToSystemViaClick(
    "Sega Master System",
    "Sonic the Hedgehog",
  );

  await libraryPage.gotToInitialSystem();
});

test("Should switch to another system via key down", async ({
  libraryPage,
}) => {
  await libraryPage.expectIsInitialSystem();

  await libraryPage.press("ArrowDown");

  await libraryPage.expectIsSystem("Game Boy", "Super Mario Land");

  await libraryPage.gotToInitialSystem();
});

test("Should open settings via mouse", async ({
  page,
  libraryPage,
  settingsPage,
}) => {
  await settingsPage.openSettingsViaClick(libraryPage.initialSystem);

  await expect(page).toHaveScreenshot();

  await settingsPage.goToSubPageViaClick(settingsPage.appearancePage.name);

  await settingsPage.closeSettingsViaClick();

  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Battletoads");

  await settingsPage.openSettingsViaClick(libraryPage.initialSystem);
  await settingsPage.closeSettingsViaClick();
});

test("Should open settings via keyboard and activate appearance options", async ({
  libraryPage,
  settingsPage,
}) => {
  await settingsPage.openSettingsAndActivateAppearanceSettings(
    libraryPage.initialSystem,
  );
});

test("Should check if focus history is valid after settings closed", async ({
  libraryPage,
}) => {
  await libraryPage.expectIsInitialSystem();

  await libraryPage.press("ArrowDown");

  await libraryPage.expectIsSystem("Game Boy", "Super Mario Land");
});

test("import all", async ({ page, libraryPage }) => {
  await libraryPage.press("ArrowDown");
  await libraryPage.expectIsSystem("Game Boy", "Super Mario Land");

  const playstationLink = page.getByRole("link", {
    name: playstationSystemName,
  });

  await expect(playstationLink).not.toBeVisible();

  await libraryPage.press("i");

  await libraryPage.expectIsSystem("Game Boy", "Super Mario Land");

  await libraryPage.goToSystemViaClick(playstationSystemName, "Gex");
});

test("advanced page", async ({ libraryPage, settingsPage }) => {
  await libraryPage.goToSystemViaClick(playstationSystemName, "Gex");
  await settingsPage.openSettingsViaClick(playstationSystemName, true);
  await expect(settingsPage.page).toHaveScreenshot();

  await libraryPage.press("ArrowRight");
  await libraryPage.press("Enter");
  await settingsPage.expectIsSubPage("Hotkeys");
  await expect(settingsPage.page).toHaveScreenshot();
  await settingsPage.press("Escape");

  await libraryPage.press("ArrowUp");
  await expect(settingsPage.page).toHaveScreenshot();
  await libraryPage.press("ArrowDown");

  await libraryPage.press("ArrowDown");
  await libraryPage.press("Enter");
  await settingsPage.expectIsSubPage("Internal Resolution");
  await expect(settingsPage.page).toHaveScreenshot();
  await libraryPage.press("ArrowDown");
  await libraryPage.press("Enter");
  await expect(settingsPage.page).toHaveScreenshot();
  await settingsPage.closeSettingsViaKeyboard(true);

  await libraryPage.goToSystemViaClick(n64SystemName, "Mario Kart 64");
  await settingsPage.openSettingsViaClick(n64SystemName, true);
  await expect(settingsPage.page).toHaveScreenshot();
  await libraryPage.press("ArrowRight");
  await libraryPage.press("ArrowDown");
  await libraryPage.press("Enter");
  await settingsPage.expectIsSubPage("Emulator");
  await expect(settingsPage.page).toHaveScreenshot();
  await libraryPage.press("ArrowDown");
  await libraryPage.press("Enter");
  await expect(settingsPage.page).toHaveScreenshot();
  await settingsPage.closeSettingsViaKeyboard(true);
});

test("import all with cleanup", async ({ page, libraryPage }) => {
  resetFiles();
  await libraryPage.goto(testName);

  const pspSystemName = "Sony PSP";
  const pspLink = page.getByRole("link", {
    name: pspSystemName,
  });

  await libraryPage.goToSystemViaClick(pspSystemName, "Little Big Planet");
  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Little Big Planet");
  await libraryPage.press("Enter");

  await expect(
    libraryPage.page.getByText(
      `"Little Big Planet.chd" does not exist anymore`,
    ),
  ).toBeVisible();
  await expect(page).toHaveScreenshot();
  await libraryPage.press("Backspace");

  await libraryPage.press("i");

  await libraryPage.expectIsInitialSystem();

  await expect(pspLink).not.toBeVisible();

  // after removing a system check if keyboard arrow up to last system and down to first system works
  await libraryPage.press("Backspace");
  await libraryPage.press("ArrowUp");
  await libraryPage.expectIsSystem("Super Nintendo Entertainment System");
  await libraryPage.press("ArrowDown");
  await libraryPage.expectIsInitialSystem();
});

test("game versions", async ({ libraryPage }) => {
  await libraryPage.goToSystemViaClick("Game Boy", "Super Mario Land");
  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused("Super Mario Land");
  await libraryPage.press("Enter");

  await libraryPage.gameVersionsPage.testGameVersionsPage();
  await libraryPage.expectIsSystem("Game Boy", "Super Mario Land");
});

test("Should open the about page", async ({
  page,
  libraryPage,
  settingsPage,
}) => {
  await settingsPage.openSettingsViaClick(libraryPage.initialSystem, true);
  await settingsPage.goToSubPageViaClick(settingsPage.aboutPage.name);
  await expect(settingsPage.aboutPage.github).toBeVisible();
  await settingsPage.press("ArrowRight");
  await settingsPage.press("ArrowDown");
  await expect(settingsPage.aboutPage.releasenotes).toBeFocused();
  await expect(page).toHaveScreenshot();
  await settingsPage.press("Enter");
  await expect(
    settingsPage.page.getByRole("heading", {
      name: "Release Notes",
    }),
  ).toBeVisible();
  await expect(page).toHaveScreenshot();
  await settingsPage.press("Escape");
  await expect(
    settingsPage.page.getByRole("heading", {
      name: "Release Notes",
    }),
  ).not.toBeVisible();
});

const metalSlugName = "Metal Slug - 1st Mission";

test("Should show error that bios folder is necessary", async ({
  page,
  libraryPage,
}) => {
  await libraryPage.press("i");
  await libraryPage.goToSystemViaClick(
    neogeoPocketColorSystemName,
    metalSlugName,
  );
  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused(metalSlugName);
  await libraryPage.press("Enter");
  await expect(page.getByText("BIOS Path")).toBeVisible();
  await expect(page).toHaveScreenshot();
});

const testBiosPath = nodepath.join(e2ePath, "testBios");

test("Should show error that bios file is necessary", async ({
  page,
  libraryPage,
  settingsPage,
}) => {
  await settingsPage.openSettingsViaClick(libraryPage.initialSystem);
  await settingsPage.goToSubPageViaClick(settingsPage.generalPage.name);
  await settingsPage.generalPage.biosPath.fill(testBiosPath);
  await settingsPage.generalPage.importAllButton.click();
  await expect(libraryPage.loadingModal).toBeVisible();
  await expect(libraryPage.loadingModal).not.toBeVisible();
  await libraryPage.press("Escape");

  await libraryPage.goToSystemViaClick(
    neogeoPocketColorSystemName,
    metalSlugName,
  );
  await libraryPage.press("ArrowRight");
  await libraryPage.expectGameFocused(metalSlugName);
  await libraryPage.press("Enter");
  await expect(
    page.getByText(
      "A BIOS File is necessary for this System. The following are supported:",
    ),
  ).toBeVisible();
  await expect(page).toHaveScreenshot();
});
