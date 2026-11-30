import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
const command=fileURLToPath(new URL("../engine/cli.mjs",import.meta.url));
test("CLI estoque: read JSON input and honor consumption rule",()=>{
 const dir=mkdtempSync(join(tmpdir(),"brgx-"));
 try {const file=join(dir,"input.json");writeFileSync(file,JSON.stringify([{code:"A",stock:1,outflow30:2,minimum:5}]));const p=spawnSync(process.execPath,[command,"estoque",file],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(JSON.parse(p.stdout).items[0].recommendedOrder,2);}
 finally {rmSync(dir,{recursive:true,force:true});}
});
test("CLI: missing source yields safe error status",()=>{
 const p=spawnSync(process.execPath,[command,"estoque","/missing-brgx.json"],{encoding:"utf8"});
 assert.equal(p.status,1);
 assert.match(p.stderr,/Erro:/);
});
