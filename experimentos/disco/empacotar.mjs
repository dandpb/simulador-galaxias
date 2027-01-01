import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const code=read('physics.mjs').replaceAll('export function','function')
const binary=readFileSync(process.argv[2]).toString('base64')
writeFileSync(process.argv[3],read('view.html').replace('/*model*/',()=>code).replace('WASM_BASE64',binary))
