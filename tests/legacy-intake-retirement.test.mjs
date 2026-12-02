import assert from "node:assert/strict";
import test from "node:test";
import { access, readFile } from "node:fs/promises";
test("legacy intake routes and helper are removed", async () => {
  for (const path of ["app/api/profile/route.ts","app/api/questions/route.ts","app/api/questions/pending/route.ts","lib/api/auth.ts"]) {
    await assert.rejects(access(new URL("../" + path, import.meta.url)), { code: "ENOENT" });
  }
});
test("legacy database retirement preserves rows and revokes column grants", async () => {
  const sql = await readFile(new URL("../supabase/maintenance/retire_legacy_intake.sql", import.meta.url),"utf8");
  assert.match(sql,/revoke all privileges \(%s\)/i);
  assert.match(sql,/as restrictive for all to anon, authenticated using \(false\)/i);
  assert.doesNotMatch(sql,/\b(?:drop table|truncate table|delete from)\b/i);
});
