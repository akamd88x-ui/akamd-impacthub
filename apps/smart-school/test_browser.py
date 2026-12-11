from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for width in [390,1280]:
  p=b.new_page(viewport={'width':width,'height':840})
  p.set_default_timeout(2500)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
  click=lambda s:p.get_by_text(s,exact=True).first.click()
  assert p.locator('.metric').first.inner_text()=='24'
  for i in range(6):
   p.locator('nav button').nth(i).click()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  click('Siswa');click('＋ Tambah siswa')
  for k,v in [('id','991'),('name','Coba <b>'),('group','9D')]:p.fill('[name='+k+']',v)
  click('Simpan')
  p.select_option('#group','9D')
  click('Asisten AI');click('Siapa yang tidak hadir?')
  assert 'Belum dicatat: 1' in p.inner_text('#answer')
  click('Presensi');p.locator('td select').select_option('Sakit')
  click('Isi yang kosong sebagai hadir')
  click('Nilai');p.locator('td input').fill('0');p.locator('td input').press('Tab')
  click('Jadwal');click('＋ Tambah jadwal')
  p.fill('[name=teacher]','Pak Uji');p.fill('[name=time]','10:00');click('Simpan')
  p.reload();p.select_option('#group','9D')
  assert p.locator('.metric').last.inner_text()=='0.0'
  click('Asisten AI');click('Siapa yang tidak hadir?')
  assert 'Coba <b> • Sakit' in p.inner_text('#answer')
  click('Jadwal hari ini');assert 'Pak Uji' in p.inner_text('#answer')
  click('Siswa')
  with p.expect_download() as d:click('Unduh CSV')
  assert 'Sakit' in d.value.path().read_text()
  assert not errors,errors
  print(width,'passed')
  p.close()
