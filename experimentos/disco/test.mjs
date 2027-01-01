import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { disk, stepJS, invariants } from './physics.mjs'
const wasm=readFileSync(process.argv[2])
const origin=disk(wasm,1024,37)
const start=origin.state.slice()
assert.deepEqual(start,disk(wasm,1024,37).state)
assert.notDeepEqual(start,disk(wasm,1024,38).state)
assert.throws(()=>origin.step(0.1))
assert.deepEqual(start,origin.state)
const distance=(a,b)=>a.reduce((m,x,i)=>Math.max(m,Math.abs(x-b[i])),0)
const base=invariants(start)
let energy=0, momentum=0
for(let i=0;i<2000;i++){
  origin.step(0.005)
  if(i%10===0){
    const [e,l]=invariants(origin.state)
    energy=Math.max(energy,Math.abs(e/base[0]-1))
    momentum=Math.max(momentum,Math.abs(l/base[1]-1))
  }
}
assert(energy<1e-4 && momentum<1e-11)
for(let i=0;i<2000;i++) origin.step(-0.005)
const reversal=distance(start,origin.state)
assert(reversal<1e-10)
function orbit(n){
  const model=disk(wasm,1,1)
  const speed=1/Math.sqrt(1.04)
  model.state.set([1,0,0,speed])
  for(let i=0;i<n;i++) model.step(2*Math.PI/speed/n)
  return Math.hypot(1-model.state[0],model.state[1])
}
const coarse=orbit(256), fine=orbit(512)
assert(fine<coarse/3.8 && fine<1e-4)
console.log({energy,momentum,reversal,coarse,fine})
for(const count of [10000,100000]){
  const sim=disk(wasm,count,0x4f524254), ref=sim.state.slice()
  const results=[[],[]]
  for(let trial=-4;trial<24;trial++){
    for(const kind of trial%2?[0,1]:[1,0]){
      const tick = kind ? sim.step : dt=>stepJS(ref,dt)
      const now=performance.now()
      for(let k=0;k<10;k++) tick(0.005)
      const elapsed=(performance.now()-now)/10
      if(trial>=0)results[kind].push(elapsed)
    }
    assert(distance(sim.state,ref)<1e-10)
  }
  const [js, blood]=results.map(s=>{s.sort((a,b)=>a-b);return (s[11]+s[12])/2})
  console.log({count,js,blood,unit:"ms per step",max_error:distance(sim.state,ref)})
}
