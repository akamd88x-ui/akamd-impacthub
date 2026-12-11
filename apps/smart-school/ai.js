// Supervised text classification with TF-IDF and nearest example retrieval.
const examples = {
  attendance: ['rekap kehadiran hari ini','berapa persen siswa hadir','absensi kelas','presensi','berapa yang masuk'],
  absent: ['siapa yang tidak hadir','siapa saja absen hari ini','siswa sakit izin atau alpa','tidak masuk sekolah','siapa yang belum hadir'],
  marks: ['berapa rata rata nilai','bagaimana hasil belajar','rekap nilai siswa','prestasi kelas','nilai per mata pelajaran'],
  support: ['pelajaran mana perlu penguatan','saran kegiatan belajar','rekomendasi remedial','buat rencana pembelajaran','materi yang perlu diulang','strategi mengajar'],
  schedule: ['jadwal hari ini','pelajaran hari ini apa','agenda mengajar','jam berapa kelas dimulai'],
  count: ['berapa jumlah siswa','total murid kelas','banyaknya siswa terdaftar']
}
const tokenize = s => s.toLowerCase().match(/[a-z]+/g) || []
const samples = Object.entries(examples).flatMap(([key, phrases]) =>
  phrases.map(p => [key, tokenize(p)]))
const weights = new Map()
for (const [,words] of samples) {
  for (const w of new Set(words)) weights.set(w,(weights.get(w)||0)+1)
}
for (const [w,n] of weights) weights.set(w, Math.log(1+samples.length/n))

function vector(words) {
  const v = new Map()
  for (const w of words) v.set(w,(v.get(w)||0)+(weights.get(w)||4))
  const norm = Math.hypot(...v.values()) || 1
  return Array.from(v,([w,x])=>[w,x/norm])
}
const training = samples.map(([k,words])=>[k,vector(words)])
function classify(question) {
  const q = new Map(vector(tokenize(question)))
  let best = .39, result = 'unknown'
  for (const [key,v] of training) {
    const score = v.reduce((s,[w,x])=>s+x*(q.get(w)||0),0)
    if (score>best) {best=score; result=key}
  }
  return result
}
if (typeof module !== 'undefined') module.exports = classify
