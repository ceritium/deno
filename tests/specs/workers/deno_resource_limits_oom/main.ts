// A web Worker created with BOTH scoped permissions AND a hard memory cap via
// `deno.resourceLimits`. The worker allocates until it exceeds the cap; the
// isolate is terminated (instead of the whole process aborting with a V8 fatal
// OOM), and the parent receives an `error` event. The host stays alive.
const worker = new Worker(
  new URL("./oom_worker.ts", import.meta.url).href,
  {
    type: "module",
    deno: {
      permissions: "inherit",
      resourceLimits: {
        maxOldGenerationSizeMb: 64,
      },
    },
  },
);

worker.addEventListener("error", (e) => {
  e.preventDefault();
  const msg = (e as ErrorEvent).message ?? String(e);
  // Stable output regardless of the exact error formatting: assert it was a
  // memory-limit kill, then confirm the host survived it.
  console.log("worker error:", msg.includes("memory limit") ? "oom" : msg);
  console.log("host still alive");
  Deno.exit(0);
});
