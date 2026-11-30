import {readFileSync} from "node:fs";
import {analyzeStock,reconcile,auditRows,conversionMetrics} from "./core.mjs";

const [cmd,...args]=process.argv.slice(2);
function load(path){return JSON.parse(readFileSync(path,"utf8"));}
try {
  let result;
  if(cmd==="estoque"&&args.length===1)result=analyzeStock(load(args[0]));
  else if(cmd==="conciliar"&&args.length===2)result=reconcile(load(args[0]),load(args[1]));
  else if(cmd==="auditar"&&args.length===1)result=auditRows(load(args[0]));
  else if(cmd==="comercial"&&args.length===2)result=conversionMetrics(load(args[0]),{opportunities:Number(args[1])});
  else throw Error("Uso: node engine/cli.mjs [estoque arquivo.json | conciliar A.json B.json | auditar arquivo.json | comercial arquivo.json oportunidades]");
  process.stdout.write(JSON.stringify(result,null,2)+"\n");
} catch(error) {process.stderr.write("Erro: "+error.message+"\n");process.exitCode=1;}
