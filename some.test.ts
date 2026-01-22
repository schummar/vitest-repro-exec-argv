import { assert, test } from "vitest";

declare const gc: () => void;

test("gc is exposed", () => {
  assert(gc);
});
