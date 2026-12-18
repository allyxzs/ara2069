import test from "node:test"; import assert from "node:assert"; import {readFileSync} from "node:fs";
import {PAGE} from "../src/pagina.ts";
const KEYS=["subtitle", "slogan", "inputs", "demo", "assess", "result", "score", "drivers", "actions", "note", "footer", "ready", "error", "risk", "title", "dim_capability", "rec_capability", "dim_compute", "rec_compute", "dim_data", "rec_data", "dim_deployment", "rec_deployment", "dim_governance", "rec_governance", "dim_uncertainty", "rec_uncertainty", "rec_maintain", "band_low", "band_mid", "band_high"];
test("three dictionaries same keys",()=>{for(const k of KEYS)assert.equal(PAGE.split('"'+k+'":').length-1,3,k);});
test("language selector and storage",()=>{assert.ok(PAGE.includes('data-lang="en"')&&PAGE.includes('data-lang="pt"')&&PAGE.includes('data-lang="es"'));assert.ok(PAGE.includes("localStorage"));assert.ok(PAGE.includes('||"en"'));});
test("readmes exist and link",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const s=readFileSync(new URL("../"+f,import.meta.url),"utf8");assert.ok(s.includes("README.pt-BR.md")&&s.includes("README.es.md"),f);}});
test("no external urls in page",()=>assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(PAGE.replace("http://www.w3.org",""))));
