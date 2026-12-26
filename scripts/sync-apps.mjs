
import {
  readFile,
  writeFile,
  rename
} from "node:fs/promises";

const developerId = 1030569527;
const country = "us";

const outputFile = new URL(
  "../src/data/apps.json",
  import.meta.url
);

const temporaryFile = new URL(
  "../src/data/apps.json.tmp",
  import.meta.url
);

async function syncApps() {
  const apiUrl = new URL(
    "https://itunes.apple.com/lookup"
  );

  apiUrl.search = new URLSearchParams({
    id: String(developerId),
    entity: "software",
    country: country,
    limit: "200"
  }).toString();

  console.log("Connecting to Apple Search API...");
  console.log(apiUrl.toString());

  const response = await fetch(apiUrl, {
    signal: AbortSignal.timeout(30000)
  });

  if (!response.ok) {
    throw new Error(
      `Apple API returned HTTP ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data.results)) {
    throw new Error("Invalid Apple API response.");
  }

  const uniqueApps = new Map();

  for (const item of data.results) {
    const isSoftware =
      item.wrapperType === "software" ||
      item.kind === "software";

    if (
      !isSoftware ||
      Number(item.artistId) !== developerId ||
      !item.trackId ||
      !item.trackName ||
      !item.trackViewUrl
    ) {
      continue;
    }

    uniqueApps.set(item.trackId, {
      id: item.trackId,
      name: item.trackName,
      category: item.primaryGenreName || "",
      artworkUrl:
        item.artworkUrl512 ||
        item.artworkUrl100 ||
        "",
      appStoreUrl: item.trackViewUrl,
      releaseDate: item.releaseDate || "",
      updatedDate: item.currentVersionReleaseDate || "",
      version: item.version || ""
    });
  }

  const apps = Array.from(uniqueApps.values());

  if (apps.length === 0) {
    throw new Error(
      "No valid apps found. Previous catalog preserved."
    );
  }

  apps.sort((a, b) => {
    return (
      b.releaseDate.localeCompare(a.releaseDate) ||
      a.id - b.id
    );
  });

  const catalog = {
    developerId,
    country,
    totalApps: apps.length,
    apps
  };

  const content =
    JSON.stringify(catalog, null, 2) + "\n";

  let previousContent = null;

  try {
    previousContent = await readFile(
      outputFile,
      "utf8"
    );
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }

  if (previousContent) {
    const previous = JSON.parse(previousContent);

    if (apps.length < previous.totalApps * 0.8) {
      throw new Error(
        "Unexpected decrease in apps. Previous catalog preserved."
      );
    }
  }

  if (previousContent === content) {
    console.log("Catalog is already up to date.");
  } else {
    await writeFile(
      temporaryFile,
      content,
      "utf8"
    );

    await rename(temporaryFile, outputFile);

    console.log("apps.json updated successfully.");
  }

  console.log(
    `Apple API results: ${data.resultCount ?? data.results.length}`
  );

  console.log(`Total apps processed: ${apps.length}`);

  if (apps.length >= 199) {
    console.warn(
      "Result limit reached. Verify catalog completeness."
    );
  }

  console.log("\nMost recent applications:");

  apps.slice(0, 5).forEach((app) => {
    console.log(`- ${app.name} (${app.releaseDate})`);
  });
}

syncApps().catch((error) => {
  console.error("Synchronization failed:");
  console.error(error.message);
  process.exitCode = 1;
});
