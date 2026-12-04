import { isSlotTaken } from "@/lib/db";
import { nowIstParts, todayIst } from "@/lib/time";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function minutesToLabel(totalMins: number) {
  let h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  const ampm = h < 12 ? "AM" : "PM";
  const h12 = h % 12 || 12;
  return `${h12}:${pad(m)} ${ampm}`;
}

type SlotRange = { start: number; end: number };

// Returns time ranges (minutes since midnight) for the given date in IST
function getDayRanges(date: string): SlotRange[] {
  const dow = new Date(`${date}T12:00:00+05:30`).getDay(); // 0=Sun
  switch (dow) {
    case 0: return [{ start: 720, end: 1170 }];           // Sun  12:00 PM – 7:30 PM
    case 1: case 3: case 5:
      return [{ start: 660, end: 1290 }];                  // Mon/Wed/Fri  11:00 AM – 9:30 PM
    case 2: return [{ start: 600, end: 1290 }];            // Tue  10:00 AM – 9:30 PM
    case 4: return [                                       // Thu  11:00 AM – 1:30 PM & 4:30 PM – 9:30 PM
      { start: 660, end: 810 },
      { start: 990, end: 1290 },
    ];
    case 6: return [{ start: 630, end: 1290 }];            // Sat  10:30 AM – 9:30 PM
    default: return [{ start: 660, end: 1290 }];
  }
}

export function generateDaySlots(date: string): string[] {
  const ranges = getDayRanges(date);
  const slots: string[] = [];
  for (const { start, end } of ranges) {
    for (let t = start; t <= end; t += 30) {
      slots.push(minutesToLabel(t));
    }
  }
  return slots;
}

function labelToMinutes(label: string) {
  const match = label.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return -1;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();
  if (ampm === "PM" && h !== 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  return h * 60 + m;
}

function isPastSlot(date: string, timeLabel: string) {
  const today = todayIst();
  if (date > today) return false;
  if (date < today) return true;
  const now = nowIstParts();
  const nowMins = now.hour * 60 + now.minute;
  return labelToMinutes(timeLabel) <= nowMins;
}

export async function getSlotsForDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Invalid date");
  }
  const times = generateDaySlots(date);
  const results = await Promise.all(
    times.map(async (time) => {
      const past = isPastSlot(date, time);
      const taken = past ? false : await isSlotTaken(date, time);
      return {
        time,
        available: !past && !taken,
        reason: past ? "past" : taken ? "booked" : null,
      };
    })
  );
  return results;
}

export async function getOpenDates(daysAhead = 14) {
  const dates = [];
  const start = new Date(`${todayIst()}T12:00:00+05:30`);
  for (let i = 0; i < daysAhead; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const slots = await getSlotsForDate(iso);
    const openCount = slots.filter((s) => s.available).length;
    dates.push({
      date: iso,
      label: d.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      openCount,
      hasSlots: openCount > 0,
    });
  }
  return dates;
}
