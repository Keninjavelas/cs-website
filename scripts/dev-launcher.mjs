import fs from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");
const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
const nextLockFile = path.join(projectRoot, ".next", "dev", "lock");
const RESTART_DELAY_MS = 2000;

// Force a normal project cwd so Next.js does not inherit a \\?\ path on Windows.
process.chdir(projectRoot);

let isShuttingDown = false;
let child = null;
let recentOutput = "";

function clearRecentOutput() {
  recentOutput = "";
}

function rememberOutput(chunk) {
  recentOutput = `${recentOutput}${chunk}`.slice(-4000);
}

function writeChunk(stream, chunk) {
  const text = chunk.toString();
  rememberOutput(text);
  stream.write(text);
}

function tryRemoveStaleLock() {
  if (!fs.existsSync(nextLockFile)) {
    return false;
  }

  try {
    fs.rmSync(nextLockFile, { force: true });
    console.warn("Removed stale Next.js dev lock file.");
    return true;
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error ? error.code : "";

    if (code === "EBUSY" || code === "EPERM") {
      console.warn("Next.js dev lock is still active. Waiting before retrying...");
      return false;
    }

    console.warn("Could not clear Next.js dev lock file:", error);
    return false;
  }
}

function stopChild(signal) {
  if (child && !child.killed) {
    child.kill(signal);
  }
}

process.on("SIGINT", () => {
  isShuttingDown = true;
  stopChild("SIGINT");
  process.exit(0);
});

process.on("SIGTERM", () => {
  isShuttingDown = true;
  stopChild("SIGTERM");
  process.exit(0);
});

function scheduleRestart(reason) {
  console.warn(`${reason} Restarting in ${RESTART_DELAY_MS / 1000}s...`);
  setTimeout(() => {
    if (!isShuttingDown) {
      startDevServer();
    }
  }, RESTART_DELAY_MS);
}

function startDevServer() {
  clearRecentOutput();
  tryRemoveStaleLock();

  child = spawn(process.execPath, [nextBin, "dev"], {
    cwd: projectRoot,
    stdio: ["inherit", "pipe", "pipe"],
    env: process.env,
  });

  child.stdout?.on("data", (chunk) => writeChunk(process.stdout, chunk));
  child.stderr?.on("data", (chunk) => writeChunk(process.stderr, chunk));

  child.on("exit", (code, signal) => {
    if (isShuttingDown) {
      return;
    }

    if (recentOutput.includes("Unable to acquire lock")) {
      tryRemoveStaleLock();
    }

    if (signal) {
      scheduleRestart(`Next.js dev server exited with signal ${signal}.`);
      return;
    }

    scheduleRestart(`Next.js dev server exited with code ${code ?? 0}.`);
  });

  child.on("error", (error) => {
    if (isShuttingDown) {
      return;
    }

    console.error("Failed to start Next.js dev server:", error);
    scheduleRestart("");
  });
}

startDevServer();
