export function disk(binary, count, seed) {
  if (!Number.isSafeInteger(count) || count < 1 || count > 1000000) throw Error('Quantidade inválida')
  const e = new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
  e.__wasm_call_ctors()
  const length = count * 4
  const ptr = e.blood_alloc(length * 8, 16) >>> 0
  if (!ptr) throw Error('Memória insuficiente')
  const state = new Float64Array(e.memory.buffer, ptr, length)
  e.sample_batch(seed, ptr, length)
  for (let i = 0; i < length; i += 4) {
    const r = 0.10 + 2.4 * Math.sqrt(state[i] * state[i+1])
    const phase = state[i+2] * 2 * Math.PI
    const v = r / Math.sqrt(r*r + 0.04) * (0.88 + 0.24 * state[i+3])
    const x = Math.cos(phase), y = Math.sin(phase)
    state[i] = x*r
    state[i+1] = y*r
    state[i+2] = -y*v
    state[i+3] = x*v
  }
  return { state, step(dt) {
    if (!e.advance(ptr, length, dt)) throw RangeError('Passo inválido')
  }}
}

export function stepJS(s, dt) {
  for (let i=0; i<s.length; i+=4) {
    const x=s[i], y=s[i+1]
    const a=dt*0.5/(x*x+y*y+0.04)
    const u=s[i+2]-a*x, v=s[i+3]-a*y
    const nx=x+dt*u, ny=y+dt*v
    const b=dt*0.5/(nx*nx+ny*ny+0.04)
    s[i]=nx
    s[i+1]=ny
    s[i+2]=u-b*nx
    s[i+3]=v-b*ny
  }
}

export function invariants(s) {
  let energy=0, momentum=0
  for (let i=0; i<s.length; i+=4) {
    const x=s[i], y=s[i+1], u=s[i+2], v=s[i+3]
    energy += (u*u+v*v+Math.log(x*x+y*y+0.04))*0.5
    momentum += x*v-y*u
  }
  return [energy, momentum]
}
