const assert = require('node:assert/strict')
const classify = require('./ai')
for (const [q,expected] of Object.entries({
  'Siapa yang tidak hadir?':'absent',
  'Rekap kehadiran hari ini':'attendance',
  'Jumlah siswa':'count',
  'Rata-rata nilai':'marks',
  'Saran kegiatan belajar':'support',
  'Jadwal hari ini':'schedule',
  'Bagaimana cuaca besok?':'unknown',
  'Berapa total murid?':'count',
  'Rekomendasi kegiatan belajar':'support'
})) assert.equal(classify(q),expected,q)
console.log('9 pengujian klasifikasi lulus')

// Minimal DOM adapter for application logic tests in Node.
const vm = require('node:vm')
const fs = require('node:fs')
const elements = new Map(), data = new Map()
const context=vm.createContext({
  classify, setTimeout:()=>{}, clearTimeout:()=>{},
  document:{querySelector(s){
    if(!elements.has(s))elements.set(s,{})
    return elements.get(s)
  }},
  localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
})
const run=code=>vm.runInContext(code,context)
run(fs.readFileSync(__dirname+'/app.js','utf8'))
assert.equal(run('pupils().length'),24)
for(let i=0;i<6;i++) assert.ok(run('page='+i+';render();$("#view").innerHTML.length')>100)
assert.equal(run("group='7A';pupils().length"),12)
run("delete db.students[1].attendance[today()]")
assert.equal(run('stats().recorded'),11)
assert.equal(run("answer('Siapa yang tidak hadir?').includes('Bima')"),false)
run('allPresent()')
assert.equal(run('stats().counts[3]'),2)
assert.equal(run('stats().recorded'),12)
run("mark({validity:{valid:true},value:'0',valueAsNumber:0},0)")
assert.equal(run('JSON.parse(localStorage.getItem(key)).students[0].grades.Matematika'),0)
assert.equal(run("agenda(day).length"),3)
assert.equal(run("esc('<img>')"),'&#60;img&#62;')
console.log('Pengujian logika aplikasi lulus')
