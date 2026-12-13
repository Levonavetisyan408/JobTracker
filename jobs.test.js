import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import express from 'express'
import {createApi} from './server/api.js'
import {createServer} from 'node:http'
import { summary, stages } from "./src/jobs.js";
test("Empty list and all four stages", () => {
  assert.equal(summary([]).rate, 0);
  assert.deepEqual(summary(stages.map((stage) => ({ stage }))), {
    total: 4,
    replies: 3,
    rate: 75,
    counts: {Sent:1, Interview:1, Offer:1, Rejected:1},
  });
});
test("API validation, create, update, restart, delete and missing record", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "jobs-"));
  let server;
  async function start() {
    server = createServer(express().use("/api/jobs",createApi(dir, [])));
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  }
  t.after(() => {
    server.close();
    rmSync(dir, { recursive: true });
  });
  await start();
  async function call(method = "GET", path = "", body, status = 200) {
    const response = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/jobs" + path,
      { method, headers: {"Content-Type":"application/json"}, body: JSON.stringify(body) },
    );
    assert.equal(response.status, status);
    return response.json();
  }
  const invalid = await call(
    "POST",
    "",
    { company: " ", date: "2026-02-30", stage: "Other" },
    422,
  );
  assert.equal(Object.keys(invalid.errors).length, 4);
  assert.deepEqual(await call(), []);
  const job = await call(
    "POST",
    "",
    { company: "Test", role: "Intern", date: "2026-11-12", stage: "Sent" },
    201,
  );
  const path = "/" + job.id;
  assert.deepEqual(summary(await call()).counts, {Sent:1, Interview:0, Offer:0, Rejected:0});
  await call("PUT", path, { ...job, stage: "Interview" });
  await new Promise((resolve) => server.close(resolve));
  await start();
  assert.equal((await call("GET", path)).stage, "Interview");
  assert.deepEqual(summary(await call()), {
    counts: {Sent:0, Interview:1, Offer:0, Rejected:0},
    replies: 1,
    total: 1,
    rate: 100,
  });
  await call("DELETE", path);
  await call("GET", path, undefined, 404);
  assert.deepEqual(await call(), []);
});
