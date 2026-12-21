import assert from "node:assert/strict";
import test from "node:test";
import { queryResultsToCsv } from "../src/queryResultsCsv.ts";

const header = "component_id,component_type,discipline,zone\r\n";
const row = {
  component_id: "PIP-001",
  component_type: "Valve",
  discipline: "Piping",
  zone: "Area A",
};

test("exports exactly the supplied rows and columns in order", () => {
  const second = { ...row, component_id: "PIP-002", ignored: "not exported" };
  assert.equal(
    queryResultsToCsv([second, row]),
    header + '"PIP-002","Valve","Piping","Area A"\r\n' +
      '"PIP-001","Valve","Piping","Area A"\r\n',
  );
});

test("preserves commas, quotes, line breaks, and Unicode inside fields", () => {
  assert.equal(
    queryResultsToCsv([{ ...row, zone: 'Étage, "Nord"\nLevel 2' }]),
    header + '"PIP-001","Valve","Piping","Étage, ""Nord""\nLevel 2"\r\n',
  );
});

test("guards formula-like strings, including whitespace and fullwidth forms", () => {
  for (const cell of ["=1+1", "+3", "-2", "@name", "  =1", "＝1", "\ttext", "\rtext", "\ntext"]) {
    assert.equal(
      queryResultsToCsv([{ ...row, zone: cell }]),
      header + '"PIP-001","Valve","Piping","\'' + cell + '"\r\n',
    );
  }
});

test("an empty result has only the header", () => {
  assert.equal(queryResultsToCsv([]), header);
});
