/**
 * Background loop for Docker live-checker service.
 * Checks YouTube only during configured schedule windows.
 */
import * as fs from "fs";
import * as path from "path";
import { runLiveCheck, writeOfflineStatus, type LiveStatus } from "./live-check";
import {
  describeSchedule,
  isNearExpectedStart,
  isWithinCheckWindow,
  loadSchedule,
  validateSchedule,
  type CheckWindow,
  type LiveCheckSchedule,
} from "./live-check-schedule";

const ACTIVE_INTERVAL_MS = 60_000;
const FAST_INTERVAL_MS = 15_000;
const IDLE_INTERVAL_MS = 300_000;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readLiveStatus(outputPath: string): LiveStatus | null {
  try {
    return JSON.parse(fs.readFileSync(outputPath, "utf8")) as LiveStatus;
  } catch {
    return null;
  }
}

/**
 * Delay before the next in-window check.
 * - 15s while offline and within the fast-check radius of an expected start time.
 * - 60s once live, or when not near any expected start time (including when no
 *   stream went live within the radius after the expected start).
 */
export function getActiveIntervalMs(
  schedule: LiveCheckSchedule,
  window: CheckWindow | undefined,
  isLive: boolean,
  date = new Date()
): number {
  if (!isLive && isNearExpectedStart(schedule, window, date)) {
    return FAST_INTERVAL_MS;
  }
  return ACTIVE_INTERVAL_MS;
}

async function maybeSyncOnLiveEnd(previous: LiveStatus | null, current: LiveStatus) {
  if (!process.env.SERVICES_OUTPUT) return;

  const { syncArchiveOnLiveEnd } = await import("./sync-on-live-end");
  await syncArchiveOnLiveEnd(previous, current);
}

async function main() {
  const schedule = loadSchedule();
  validateSchedule(schedule);
  const outputPath = process.env.LIVE_STATUS_OUTPUT ?? "/var/live-status/live-status.json";

  console.log(`Live checker schedule: ${describeSchedule(schedule)}`);
  console.log(
    `Active polling: every ${ACTIVE_INTERVAL_MS / 1000}s, or every ${FAST_INTERVAL_MS / 1000}s while offline within ${
      schedule.fastCheckRadiusMinutes ?? 15
    } min of an expected start time`
  );
  console.log(`Outside schedule: every ${IDLE_INTERVAL_MS / 1000}s (writes not live)`);
  console.log(`Writing live status to ${outputPath}`);

  if (!fs.existsSync(outputPath)) {
    console.log("Live status file missing — seeding before first check.");
    await writeOfflineStatus({ scheduledCheck: false });
  }

  let previousStatus = readLiveStatus(outputPath);

  while (true) {
    const { active, window } = isWithinCheckWindow(schedule);

    try {
      if (active) {
        const label = window?.label ?? "scheduled window";
        console.log(`Within check window: ${label}`);
        const status = await runLiveCheck();
        await maybeSyncOnLiveEnd(previousStatus, status);
        previousStatus = status;
        const interval = getActiveIntervalMs(schedule, window, status.isLive);
        if (interval === FAST_INTERVAL_MS) {
          console.log(`Not live near an expected start — next check in ${interval / 1000}s`);
        }
        await sleep(interval);
      } else {
        console.log("Outside check schedule — skipping YouTube check.");
        const status = await writeOfflineStatus({ scheduledCheck: false });
        previousStatus = status;
        await sleep(IDLE_INTERVAL_MS);
      }
    } catch (error) {
      console.error(error);
      await sleep(ACTIVE_INTERVAL_MS);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
