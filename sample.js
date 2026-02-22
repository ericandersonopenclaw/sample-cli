#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const n = parseInt(process.argv[2]) || 1;
const lines = input.split('\n').filter(l => l.trim());
for (let i = 0; i < n && lines.length; i++) {
  console.log(lines.splice(Math.floor(Math.random() * lines.length), 1)[0]);
}
