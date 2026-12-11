'use strict'
const $ = s=>document.querySelector(s)
const esc = s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const options = (items,value)=>items.map(i=>`<option ${i===value?'selected':''}>${esc(i)}</option>`).join('')
const dayName = d=>d.toLocaleDateString('id-ID',{weekday:'long'})
function today(){
  const d=new Date()
  return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
const days=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu']
const subjects=['Matematika','Bahasa Indonesia','IPA','IPS','Bahasa Inggris','Informatika','Seni Budaya','PJOK','PPKn','Agama']
const statuses=['Belum dicatat','Hadir','Sakit','Izin','Alpa']
const pages=['Beranda','Siswa','Presensi','Nilai','Jadwal','Asisten AI']
const icons=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M16 21V18Q16 14 9 14T2 18V21M13 7A4 4 0 1 1 5 7A4 4 0 1 1 13 7M17 4Q23 7 17 10M19 15Q22 16 22 21','M4 4H20V21H4ZM8 12L11 15L16 9','M4 3H20V21H4ZM8 8H16M8 12H16M8 16H12','M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7','M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2V8M16 5H22']
const key='ruangkelas.v1'
function demo(){
  const students='Alya Bima Citra Danu Eka Fajar Gita Hani Irfan Joko Kirana Lutfi Maya Nanda Oki Putri Raka Sari Tio Umi Vina Wawan Yuni Zaki'.split(' ').map((name,i)=>({
    id:String(101+i),name,group:i<12?'7A':'7B',
    attendance:{[today()]:i%11?'Hadir':'Izin'},
    grades:Object.fromEntries(subjects.slice(0,4).map((s,j)=>[s,60+(i*7)%20+j*4]))
  }))
  const lessons=['7A','7B'].flatMap((group,k)=>['07:30','09:00','10:45'].map((time,i)=>({group,time,day:dayName(new Date()),subject:subjects[i+k],teacher:['Bu Ana','Pak Adi','Bu Lia','Pak Rio'][i+k]})))
  return {students,lessons}
}
let db=JSON.parse(localStorage.getItem(key)||'null')||demo()
let page=0,group='',date=today(),subject=subjects[0],day=dayName(new Date()),timer
function notify(msg){
  clearTimeout(timer)
  $('#toast').textContent=msg
  $('#toast').hidden=false
  timer=setTimeout(()=>$('#toast').hidden=true,2800)
}
function save(msg='Perubahan tersimpan'){
  try{localStorage.setItem(key,JSON.stringify(db))}
  catch{alert('Gagal menyimpan. Periksa ruang penyimpanan peramban.');location.reload();return}
  render();notify(msg)
}
if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(db))
function groups(){return [...new Set([...db.students,...db.lessons].map(s=>s.group))].sort()}
const pupils=()=>db.students.filter(s=>!group||s.group===group)
const agenda=d=>db.lessons.filter(l=>l.day===d&&(!group||l.group===group)).sort((a,b)=>a.time.localeCompare(b.time))
function averages(){
  return subjects.map(s=>{
    const values=pupils().map(p=>p.grades[s]).filter(Number.isFinite)
    return {s,n:values.length,avg:values.reduce((a,b)=>a+b,0)/values.length}
  }).filter(a=>a.n).sort((a,b)=>a.avg-b.avg)
}
function stats(){
  const rows=pupils(), counts=statuses.map(t=>rows.filter(p=>(p.attendance[today()]||statuses[0])===t).length)
  const recorded=rows.length-counts[0], scores=averages()
  const mean=scores.reduce((sum,a)=>sum+a.n*a.avg,0)/scores.reduce((sum,a)=>sum+a.n,0)
  return {counts,recorded,rate:recorded?Math.round(counts[1]*100/recorded)+'%':'—',mean:Number.isFinite(mean)?mean.toFixed(1):'—',scores}
}
function advice(){
  const a=averages()[0]
  if(!a)return 'Masukkan nilai untuk mendapatkan saran kegiatan belajar.'
  return `${a.s} memiliki rata-rata terendah (${a.avg.toFixed(1)} dari ${a.n} nilai). ${a.avg<75?'Bahas satu contoh soal selama 5 menit, lalu latih siswa berpasangan selama 10 menit.':'Minta siswa menjelaskan penyelesaian soal secara berpasangan selama 10 menit.'} Tutup dengan dua soal mandiri dan tinjau jawabannya.`
}
function answer(q){
  const {counts,recorded,rate,mean,scores}=stats()
  const lessons=agenda(dayName(new Date()))
  switch(classify(q)){
    case 'attendance':return `Hari ini tercatat ${counts[1]} hadir dari ${recorded} presensi (${rate}). Belum dicatat: ${counts[0]}.`
    case 'absent':return (pupils().filter(p=>statuses.slice(2).includes(p.attendance[today()])).map(p=>p.name+' • '+p.attendance[today()]).join('\n')||'Belum ada catatan ketidakhadiran.')+'\nBelum dicatat: '+counts[0]
    case 'marks':return scores.length?'Rata-rata seluruh nilai: '+mean+'\n'+scores.map(a=>a.s+': '+a.avg.toFixed(1)+' ('+a.n+' nilai)').join('\n'):'Belum ada nilai.'
    case 'support':return advice()
    case 'schedule':return lessons.map(l=>l.time+' • '+l.group+' • '+l.subject+' • '+l.teacher).join('\n')||'Hari ini tidak ada jadwal.'
    case 'count':return pupils().length+' siswa terdaftar.'
    default:return 'Saya belum memahami pertanyaan itu. Coba pilih salah satu contoh di atas.'
  }
}
function go(i){page=i;render();window.scrollTo(0,0)}
function render(){
  if(!groups().includes(group))group=''
  $('#today').textContent=new Date().toLocaleDateString('id-ID',{dateStyle:'full'})
  $('h1').textContent=pages[page]
  $('nav').innerHTML=pages.map((p,i)=>`<button class="${i===page?'active':''}" onclick="go(${i})"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[i]}"/></svg>${p}</button>`).join('')
  $('#group').innerHTML='<option value="">Semua kelas</option>'+options(groups(),group)
  $('#view').innerHTML=[home,students,presence,grades,schedule,assistant][page]()
}
$('#group').onchange=e=>{group=e.target.value;render()}
function entries(d,editable=false){
  return agenda(d).map(l=>`<div class="entry"><b>${l.time}</b><div style="flex:1"><b>${l.subject}</b><br><small>${esc(l.group)} · ${esc(l.teacher)}</small></div>${editable?`<button class="danger" onclick="removeLesson(${db.lessons.indexOf(l)})">Hapus</button>`:''}</div>`).join('')||'<small>Belum ada jadwal.</small>'
}
function home(){
  const {rate,recorded,scores,mean}=stats()
  return `<div class="hero"><h2>Selamat datang, Guru!</h2><p>${scores.length?'Prioritas belajar hari ini • '+scores[0].s+' memiliki rata-rata terendah, '+scores[0].avg.toFixed(1)+'.':'Mulai dengan menambahkan siswa dan nilai kelas.'}</p><button onclick="go(5);askAI('Saran kegiatan belajar')">✧ Lihat saran AI</button></div>
  <div class="grid">${[['Siswa',pupils().length,group||'Semua kelas'],['Kehadiran',rate,recorded+' dicatat hari ini'],['Rerata nilai',mean,scores.length+' mapel']].map(([k,v,t])=>`<section><small>${k}</small><div class="metric">${v}</div><small>${esc(t)}</small></section>`).join('')}</div>
  <div class="split"><section><div class="row"><h2>Nilai per pelajaran</h2><button class="light" onclick="go(3)">Nilai →</button></div>
  ${scores.map(a=>`<div class="row" style="margin:0">${a.s}<b>${a.avg.toFixed(1)}</b></div><div class="track"><div style="width:${a.avg}%"></div></div>`).join('')||'Belum ada nilai.'}</section>
  <section><div class="row"><h2>Jadwal hari ini</h2><button class="light" onclick="day=dayName(new Date());go(4)">Jadwal →</button></div>${entries(dayName(new Date()))}</section></div>
  <div class="row"><small>Data lokal di peramban ini. Gunakan nama samaran.</small><button class="danger" onclick="clearData()">Kosongkan data</button></div>`
}
function clearData(){
  if(prompt('Semua kelas, nilai, presensi dan jadwal lokal akan dihapus. Ketik HAPUS untuk melanjutkan.')==='HAPUS'){
    db={students:[],lessons:[]};save('Semua data dihapus')
  }
}
function table(title,extra){
  return `<div class="scroll"><table><thead><tr><th>NIS</th><th>Nama</th><th>Kelas</th><th>${title}</th></tr></thead><tbody>${pupils().map(p=>`<tr><td>${esc(p.id)}</td><td>${esc(p.name)}</td><td>${esc(p.group)}</td><td>${extra(p,db.students.indexOf(p))}</td></tr>`).join('')||'<tr><td colspan="4">Belum ada siswa. Tambahkan di menu Siswa.</td></tr>'}</tbody></table></div>`
}
function students(){
  return `<section><div class="row"><input type="search" placeholder="Cari nama atau NIS" oninput="searchRows(this.value)"><button onclick="edit()">＋ Tambah siswa</button><button class="light" onclick="download()">Unduh CSV</button></div>${table('Tindakan',(_,i)=>`<button class="light" onclick="edit(${i})">Kelola</button>`)}</section>`
}
function searchRows(q){
  document.querySelectorAll('tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q.toLowerCase()))
}
function modal(content,submit){
  $('#editor').innerHTML=content+'<div class="row"><button type="button" class="light" onclick="document.querySelector(\'dialog\').close()">Batal</button><button>Simpan</button></div>'
  $('#editor').onsubmit=e=>{
    e.preventDefault()
    const values=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
    if(Object.values(values).includes(''))return alert('Lengkapi semua kolom.')
    if(submit(values)===false)return
    $('dialog').close();save()
  }
  $('dialog').showModal()
}
function field(label,name,value=''){
  return `<label>${label}<input name="${name}" maxlength="60" required value="${esc(value)}"></label>`
}
function edit(i){
  const p=db.students[i]
  modal('<h2>'+(p?'Kelola':'Tambah')+' siswa</h2>'+field('Nomor induk siswa','id',p?.id)+field('Nama','name',p?.name)+field('Kelas','group',p?.group||group)+(p?`<button type="button" class="danger" onclick="removeStudent(${i})">Hapus siswa</button>`:''),v=>{
    if(db.students.some(s=>s!==p&&s.id===v.id)){alert('NIS sudah digunakan.');return false}
    if(p)Object.assign(p,v)
    else db.students.push({...v,attendance:{},grades:{}})
    if(group)group=v.group
  })
}
function removeStudent(i){
  if(confirm('Hapus siswa beserta nilai dan presensinya?')){
    db.students.splice(i,1);$('dialog').close();save()
  }
}
function presence(){
  return `<section><div class="row"><input type="date" aria-label="Tanggal" value="${date}" max="${today()}" onchange="if(this.value&&this.value<=today())date=this.value;render()"><button onclick="allPresent()">Isi yang kosong sebagai hadir</button></div>${table('Presensi',(p,i)=>`<select aria-label="Presensi ${esc(p.name)}" onchange="db.students[${i}].attendance[date]=this.value;save()">${options(statuses,p.attendance[date])}</select>`)}</section>`
}
function allPresent(){
  for(const p of pupils())if(!p.attendance[date]||p.attendance[date]===statuses[0])p.attendance[date]='Hadir'
  save()
}
function grades(){
  return `<section><div class="row"><select aria-label="Mata pelajaran" onchange="subject=this.value;render()">${options(subjects,subject)}</select><small>Satu nilai per mata pelajaran • Otomatis tersimpan</small></div>${table('Nilai (0–100)',(p,i)=>`<input type="number" min="0" max="100" step="0.1" aria-label="Nilai ${esc(p.name)}" value="${p.grades[subject]??''}" onchange="mark(this,${i})">`)}</section>`
}
function mark(el,i){
  if(!el.validity.valid){alert('Masukkan nilai 0–100 dengan maksimal satu desimal.');render();return}
  const grades=db.students[i].grades
  if(el.value==='')delete grades[subject]
  else grades[subject]=el.valueAsNumber
  try{localStorage.setItem(key,JSON.stringify(db));notify('Nilai tersimpan')}
  catch{alert('Gagal menyimpan.');location.reload()}
}
function schedule(){
  return `<section><div class="row"><select aria-label="Hari" onchange="day=this.value;render()">${options(days,day)}</select><button onclick="lesson()">＋ Tambah jadwal</button></div>${entries(day,true)}</section>`
}
function lesson(){
  modal(`<h2>Jadwal ${day}</h2>${field('Kelas','group',group)}${field('Guru','teacher')}<label>Mata pelajaran<select name="subject">${options(subjects)}</select></label><label>Jam mulai<input type="time" required name="time"></label>`,v=>{
    if(db.lessons.some(l=>l.day===day&&l.time===v.time&&(l.group===v.group||l.teacher===v.teacher))){alert('Kelas atau guru sudah memiliki jadwal pada jam ini.');return false}
    db.lessons.push({...v,day});if(group)group=v.group
  })
}
function removeLesson(i){if(confirm('Hapus jadwal ini?')){db.lessons.splice(i,1);save()}}
function assistant(){
  return `<section><h2>✧ Tanya tentang kelas</h2><p>AI lokal mengenali topik pertanyaan dan menghitung jawaban dari data kelas yang dipilih.</p>
  <div class="chips">${['Rekap kehadiran hari ini','Siapa yang tidak hadir?','Rata-rata nilai','Jadwal hari ini','Jumlah siswa','Saran kegiatan belajar'].map(q=>`<button class="light" onclick="askAI(this.textContent)">${q}</button>`).join('')}</div>
  <form id="ask" onsubmit="event.preventDefault();askAI(this.elements.q.value)"><input name="q" maxlength="180" placeholder="Tulis pertanyaan…" required><button>Tanya</button></form>
  <p id="answer" aria-live="polite" hidden></p><small>Topik terbatas pada contoh di atas. Periksa kembali saran sebelum digunakan.</small></section>`
}
function askAI(q){
  $('#ask input').value=q
  $('#answer').hidden=false
  $('#answer').textContent=answer(q)
}
function download(){
  const dates=[...new Set(pupils().flatMap(p=>Object.keys(p.attendance)))].sort()
  const rows=[['NIS','Nama','Kelas',...subjects,...dates],...pupils().map(p=>[p.id,p.name,p.group,...subjects.map(s=>p.grades[s]??''),...dates.map(d=>p.attendance[d]||'')])]
  const quote=x=>'"'+(/^[=+@-]/.test(x)?"'":'')+String(x).replaceAll('"','""')+'"'
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
  link.download='rekap-'+today()+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
render()
