// ════════════════════════
// DATA
// ════════════════════════
const DEST=[
  {id:1,name:'Raja Ampat',loc:'Papua Barat',pulau:'Papua',kat:['alam','pantai'],badge:'Top Pick',bc:'au',rating:'4.9',
   img:'raja ampat 1.jpeg',
   thumb:'raja ampat 1.jpeg',
   desc:'Surga bawah laut dengan terumbu karang terkaya di dunia.',
   descL:'Raja Ampat adalah kepulauan di Papua Barat yang terdiri dari lebih dari 1.500 pulau kecil, gosong pasir, dan atol. Kawasan ini merupakan jantung segitiga terumbu karang dunia dan menyimpan keanekaragaman hayati laut yang paling kaya di planet ini. Lebih dari 1.500 spesies ikan, 700 spesies moluska, dan 537 spesies karang hidup di sini. Pulau-pulau batu kapur yang menjulang dari laut biru-hijau menciptakan panorama yang terasa seperti lukisan.',
   tags:['Snorkeling','Diving','Island Hopping'],
   galeri:['raja ampat 1.jpeg','bawah laut papua.jpeg','raja ampat.jpeg'],
   tips:['Kunjungi Oktober–April untuk visibilitas bawah laut terbaik','Bawa uang tunai cukup — ATM sangat terbatas','Daftarkan diri di pos masuk untuk mendapat pin Raja Ampat'],
   bestTime:'Okt – Apr',durasi:'3–7 Hari',budget:'Rp 3.000.000 – 8.000.000 / hari'},

  {id:2,name:'Kawah Ijen',loc:'Banyuwangi, Jawa Timur',pulau:'Jawa',kat:['alam','petualangan'],badge:'Trending',bc:'g',rating:'4.7',
   img:'kawah ijen 1.jpeg',
   thumb:'kawah ijen 1.jpeg',
   desc:'Fenomena api biru alami yang hanya ada dua di dunia.',
   descL:'Kawah Ijen adalah kompleks gunung berapi di perbatasan Kabupaten Banyuwangi dan Bondowoso, Jawa Timur. Kawah ini terkenal dengan fenomena api biru (blue fire) yang hanya bisa ditemukan di dua tempat di dunia. Danau kawah berwarna hijau toska di puncaknya merupakan danau asam terbesar di dunia.',
   tags:['Hiking','Blue Fire','Sunrise'],
   galeri:['kawah ijen 1.jpeg','kawah ijen 2.jpeg','kawah ijen.jpeg'],
   tips:['Mulai pendakian jam 01.00 dini hari','Wajib pakai masker gas — beli di pos pendakian','Pakai jaket tebal, suhu bisa 2–8°C'],
   bestTime:'Apr – Okt',durasi:'1–2 Hari',budget:'Rp 500.000 – 1.500.000 / hari'},

  {id:3,name:'Tanah Lot',loc:'Tabanan, Bali',pulau:'Bali',kat:['budaya','pantai'],badge:'',bc:'',rating:'4.6',
   img:'tanah lot 2.jpeg',
   thumb:'tanah lot 2.jpeg',
   desc:'Pura ikonik di atas batu karang di tengah laut.',
   descL:'Tanah Lot adalah salah satu pura paling ikonik di Bali, berdiri megah di atas bongkahan batu karang yang dikelilingi laut. Kawasan ini dikenal sebagai salah satu titik terbaik untuk menyaksikan matahari terbenam di Bali, dengan siluet pura yang dramatis.',
   tags:['Sunset','Budaya','Fotografi'],
   galeri:['tanah lot 2.jpeg','tanah lot.jpeg','tanah lot 1.jpeg'],
   tips:['Datang sore hari 16.00–18.00 untuk sunset terbaik','Kenakan sarung saat memasuki area pura','Hindari kunjungan saat upacara keagamaan berlangsung'],
   bestTime:'Sepanjang Tahun',durasi:'2–4 Jam',budget:'Rp 300.000 – 700.000 / orang'},

  {id:4,name:'Tumpak Sewu',loc:'Lumajang, Jawa Timur',pulau:'Jawa',kat:['alam','petualangan'],badge:'Hits',bc:'g',rating:'4.8',
   img:'tumpak sewu.jpeg',
   thumb:'tumpak sewu.jpeg',
   desc:'Dijuluki Niagara-nya Indonesia, air terjun setinggi 120m.',
   descL:'Tumpak Sewu adalah air terjun bertingkat yang memiliki lebar mencapai 120 meter. Terletak di lereng Gunung Semeru, air terjun ini dikelilingi tebing-tebing tinggi yang ditumbuhi vegetasi lebat hijau pekat.',
   tags:['Trekking','Waterfall','Fotografi'],
   galeri:['tumpak sewu.jpeg','tumpak sewu 2.jpeg','tumpak sewu 1.jpeg'],
   tips:['Sewa guide lokal untuk jalur canyon Rp 100–150 ribu','Gunakan sandal gunung — jalur licin dan berbatu','Datang pagi sebelum kabut turun untuk foto terbaik'],
   bestTime:'Mei – Okt',durasi:'1–2 Hari',budget:'Rp 400.000 – 1.000.000 / hari'},

  {id:5,name:'Borobudur',loc:'Magelang, Jawa Tengah',pulau:'Jawa',kat:['budaya'],badge:'UNESCO',bc:'au',rating:'4.8',
   img:'borobudur.jpeg',
   thumb:'borobudur.jpeg',
   desc:'Candi Buddha terbesar di dunia dari abad ke-9.',
   descL:'Candi Borobudur adalah monumen Buddha terbesar di dunia yang dibangun pada abad ke-8 dan ke-9 Masehi oleh Dinasti Syailendra. Terdiri dari sembilan teras bertumpuk dihiasi 2.672 panel relief dan 504 arca Buddha. Warisan Dunia UNESCO sejak 1991.',
   tags:['Sejarah','UNESCO','Sunrise'],
   galeri:['borobudur.jpeg','borobudur 1.jpeg','borobudur 2.jpeg'],
   tips:['Paket sunrise wajib dipesan H-3','Gunakan jasa guide resmi untuk penjelasan relief','Kunjungi di luar peak season Juli–Agustus'],
   bestTime:'Apr – Okt',durasi:'1–2 Hari',budget:'Rp 250.000 – 600.000 / orang'},

  {id:6,name:'Komodo Island',loc:'Labuan Bajo, NTT',pulau:'NTT',kat:['alam','petualangan'],badge:'New 7 Wonders',bc:'au',rating:'4.9',
   img:'komodo.jpeg',
   thumb:'komodo.jpeg',
   desc:'Rumah bagi komodo, kadal terbesar di dunia.',
   descL:'Taman Nasional Komodo merupakan rumah bagi Komodo — kadal terbesar di dunia yang bisa mencapai panjang 3 meter dan berat 70 kg. Terdiri dari tiga pulau besar: Komodo, Rinca, dan Padar. Kawasan ini juga punya Pink Beach yang langka dan perairan penuh manta ray.',
   tags:['Komodo','Diving','Trekking'],
   galeri:['komodo.jpeg','labuan bajo.jpeg','labuan bajo 1.jpeg'],
   tips:['Wajib didampingi ranger resmi saat trekking','Pink Beach terbaik dikunjungi pagi hari','Pesan liveaboard 2–3 bulan sebelumnya'],
   bestTime:'Apr – Des',durasi:'2–5 Hari',budget:'Rp 1.500.000 – 5.000.000 / hari'},

  {id:7,name:'Hutan Kalimantan',loc:'Kalimantan Tengah',pulau:'Kalimantan',kat:['alam','petualangan'],badge:'Eksotis',bc:'g',rating:'4.8',
   img:'hutan kalimantan.jpeg',
   thumb:'hutan kalimantan.jpeg',
   desc:'Hutan hujan tropis terluas di Asia Tenggara, rumah bagi orangutan.',
   descL:'Hutan hujan Kalimantan adalah salah satu ekosistem tertua dan paling kaya hayati di dunia, berusia lebih dari 130 juta tahun. Rumah bagi orangutan Kalimantan, bekantan, dan ribuan spesies endemik. Sungai Mahakam membuka pintu menuju kehidupan liar yang belum terjamah.',
   tags:['Wildlife','Trekking','River Cruise'],
   galeri:['hutan kalimantan.jpeg','hutan kalimantan 1.jpeg','hutan kalimantan 2.jpeg'],
   tips:['Kunjungi pusat rehabilitasi orangutan di Tanjung Puting','Sewa klotok untuk river cruise Sungai Sekonyer','Bawa pakaian cepat kering dan obat anti-nyamuk DEET'],
   bestTime:'Jun – Sep',durasi:'3–7 Hari',budget:'Rp 800.000 – 2.500.000 / hari'},

  {id:8,name:'Danau Toba',loc:'Sumatera Utara',pulau:'Sumatera',kat:['alam','budaya'],badge:'Ikonik',bc:'au',rating:'4.7',
   img:'danau toba.jpeg',
   thumb:'danau toba.jpeg',
   desc:'Danau vulkanik terbesar di dunia dengan budaya Batak yang kaya.',
   descL:'Danau Toba adalah danau vulkanik terbesar di dunia, terbentuk dari letusan supervulkan 74.000 tahun lalu. Di tengahnya berdiri Pulau Samosir yang lebih besar dari Singapura. Jantung budaya suku Batak dengan rumah adat, tari Tor-tor, dan ulos yang legendaris.',
   tags:['Danau Vulkanik','Budaya Batak','Alam'],
   galeri:['danau toba.jpeg','rumah adat.jpeg','tari.jpeg'],
   tips:['Naik feri dari Parapat ke Pulau Samosir','Coba sup ikan arsik khas Batak Toba','Kunjungi Simanindo untuk pertunjukan tari Sigale-gale'],
   bestTime:'Apr – Sep',durasi:'3–5 Hari',budget:'Rp 400.000 – 1.200.000 / hari'},

  {id:9,name:'Tana Toraja & Bunaken',loc:'Sulawesi',pulau:'Sulawesi',kat:['budaya','alam'],badge:'Unik',bc:'g',rating:'4.8',
   img:'tana toraja.jpeg',
   thumb:'tana toraja.jpeg',
   desc:'Tradisi megalitik Toraja yang memukau dan taman laut Bunaken yang legendaris.',
   descL:'Sulawesi menawarkan dua magnet wisata yang kontras. Tana Toraja di selatan adalah budaya paling unik di dunia — rumah tongkonan, upacara Rambu Solo, dan kuburan tebing yang menakjubkan. Di utara, Taman Nasional Bunaken adalah pusat keanekaragaman hayati laut tertinggi di dunia dengan wall diving hingga 1.566 meter.',
   tags:['Tana Toraja','Bunaken','Budaya'],
   galeri:['tana toraja.jpeg','tana toraja 1.jpeg','tana toraja 2.jpeg'],
   tips:['Upacara Rambu Solo biasanya Juli–Agustus','Menginap di homestay tongkonan untuk pengalaman autentik','Sertifikasi diving diperlukan untuk Bunaken'],
   bestTime:'Jul – Okt',durasi:'4–7 Hari',budget:'Rp 600.000 – 1.800.000 / hari'},
];

const GAL=[
  {img:'raja ampat 1.jpeg',name:'Raja Ampat',loc:'Papua Barat',kat:'pantai',did:1},
  {img:'tanah lot 2.jpeg',name:'Tanah Lot',loc:'Bali',kat:'budaya',did:3},
  {img:'tumpak sewu.jpeg',name:'Tumpak Sewu',loc:'Jawa Timur',kat:'alam',did:4},
  {img:'kawah ijen 1.jpeg',name:'Kawah Ijen',loc:'Jawa Timur',kat:'petualangan',did:2},
  {img:'borobudur.jpeg',name:'Borobudur',loc:'Jawa Tengah',kat:'budaya',did:5},
  {img:'komodo.jpeg',name:'Komodo',loc:'NTT',kat:'petualangan',did:6},
  {img:'pantai tropik.jpeg',name:'Pantai Tropik',loc:'Indonesia',kat:'pantai',did:null},
  {img:'bawah laut papua.jpeg',name:'Bawah Laut Papua',loc:'Papua',kat:'pantai',did:1},
  {img:'hutan kalimantan.jpeg',name:'Hutan Kalimantan',loc:'Kalimantan',kat:'alam',did:7},
  {img:'tana toraja.jpeg',name:'Tana Toraja',loc:'Sulawesi',kat:'budaya',did:9},
  {img:'danau toba.jpeg',name:'Danau Toba',loc:'Sumatera',kat:'alam',did:8},
  {img:'danau vulkanik.jpeg',name:'Danau Vulkanik',loc:'Jawa',kat:'alam',did:null},
];


// ════════════════════════
// STATE
// ════════════════════════
let pg='home', did=null, dkat='semua', gkat='semua';
let lbIdx=0, lbList=[];
let aMode='login';
let users=JSON.parse(localStorage.getItem('wn_u')||'[]');
let me=JSON.parse(localStorage.getItem('wn_s')||'null');

// ════════════════════════
// ROUTER
// ════════════════════════
function go(page,param){
  pg=page;
  if(page==='auth') aMode=param||'login';
  if(page==='detail'&&param) did=param;
  if(page==='destinasi'&&typeof param==='string') dkat=param;
  window.scrollTo({top:0});
  render();
  syncNav();
  document.getElementById('mobm').classList.remove('open');
}
function syncNav(){
  document.querySelectorAll('[data-p]').forEach(a=>a.classList.toggle('on',a.dataset.p===pg||(pg==='detail'&&a.dataset.p==='destinasi')));
  const nav=document.getElementById('nav');
  nav.classList.toggle('clear',pg==='home'&&window.scrollY<60);
  nav.classList.toggle('glass',!(pg==='home'&&window.scrollY<60));
  const l=document.getElementById('nl'),r=document.getElementById('nr'),u=document.getElementById('nua');
  if(me){l.style.display='none';r.style.display='none';u.style.display='flex';document.getElementById('ngreet').textContent='Halo, '+me.name.split(' ')[0]+'!';}
  else{l.style.display='';r.style.display='';u.style.display='none';}
  const ma=document.getElementById('mob-auth');
  if(me){ma.textContent='👤 Akun Saya';ma.onclick=()=>{go('member');toggleMob()};}
  else{ma.textContent='🔐 Masuk / Daftar';ma.onclick=()=>{go('auth');toggleMob()};}
}
function render(){
  const app=document.getElementById('app');
  const views={home:rHome,tentang:rTentang,destinasi:rDest,detail:rDetail,galeri:rGaleri,tips:rTips,auth:rAuth,member:rMember};
  app.innerHTML=(views[pg]||rHome)();
  app.style.animation='none';app.offsetHeight;app.style.animation='';
  initReveal();
  if(pg==='home') initStatsHome();
  if(pg==='tentang') initStatsAbout();
}
// ════════════════════════
// HOME
// ════════════════════════
function rHome(){
  return`
<section id="hero" style="padding:0;margin:0;position:relative;height:100vh;min-height:580px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
  <div class="hbg"><img src="beranda.jpeg" alt="Indonesia"/></div>
  <div class="hov"></div><div class="hgrain"></div>
  <div class="hcnt">
    <div class="hbadge">✦ Selamat Datang di Indonesia</div>
    <h1 class="htitle">Jelajahi <em>Keajaiban</em><span class="l2">Nusantara Kita</span></h1>
    <p class="hsub">Ribuan pulau, hutan tropis purba, dan budaya yang tak tertandingi menunggumu.</p>
    <div class="hbtns">
      <button class="hbp" onclick="go('destinasi')">Jelajahi Destinasi →</button>
      <button class="hbo" onclick="go('galeri')">Lihat Galeri</button>
    </div>
  </div>
  <div class="hscroll">SCROLL</div>
</section>
<div class="sstrip">
  <div class="sst"><div class="sst-n" data-t="17508">0</div><div class="sst-l">Pulau</div></div>
  <div class="sst"><div class="sst-n" data-t="300">0</div><div class="sst-l">Suku Bangsa</div></div>
  <div class="sst"><div class="sst-n" data-t="50">0</div><div class="sst-l">Taman Nasional</div></div>
  <div class="sst"><div class="sst-n" data-t="9">0</div><div class="sst-l">Warisan UNESCO</div></div>
</div>
${rFt()}`;
}

// ════════════════════════
// TENTANG
// ════════════════════════
function rTentang(){
  return`
<div class="ph">
  <div class="ph-bg"><img src="tentang.jpeg" alt=""/></div>
  <div class="ph-overlay"></div>
  <div class="ph-inner">
    <p class="ph-tag">✦ Mengenal Kami</p>
    <h1 class="ph-h">Tentang <em>WisataNusantara</em></h1>
    <p class="ph-sub">Platform wisata Indonesia yang lahir dari kecintaan mendalam terhadap keindahan bumi Nusantara.</p>
  </div>
</div>
<div class="bc"><a onclick="go('home')">🏠 Beranda</a><sep>/</sep><span class="cur">Tentang Kami</span></div>

<!-- MISI -->
<div class="mis-wrap">
  <div class="mis-img-col reveal">
    <img class="mis-img" src="indonesia alamm.jpeg" alt="Indonesia Alam"/>
    <div class="mis-card-a"><div class="mca-n">2019</div><div class="mca-l">Berdiri Sejak</div></div>
    <div class="mis-card-b"><div class="mcb-v">500+</div><div class="mcb-l">Destinasi Dikurasi</div></div>
  </div>
  <div class="reveal d2">
    <div class="eyebrow" style="color:var(--accent);">✦ Misi Kami</div>
    <h2 class="sttl" style="font-size:clamp(1.9rem,3.5vw,2.7rem);margin-bottom:18px;">Menginspirasi Indonesia Menjelajahi Negerinya Sendiri</h2>
    <p class="sbdy">WisataNusantara lahir dari keyakinan sederhana: Indonesia adalah salah satu negara paling indah di dunia, namun masih banyak keajaiban tersembunyinya yang belum diketahui bahkan oleh warganya sendiri.</p>
    <p class="sbdy" style="margin-top:12px;">Kami hadir sebagai panduan perjalanan digital yang mengkurasi destinasi terbaik, memberikan informasi akurat, dan membantu setiap traveler merencanakan perjalanan impian.</p>
    <button class="btn-fill" style="margin-top:24px;" onclick="go('destinasi')">Mulai Jelajahi →</button>
  </div>
</div>

<!-- ALAM INDONESIA GALLERY -->
<div class="alam-section">
  <div class="alam-head">
    <div class="eyebrow">✦ Indonesia dalam Gambar</div>
    <h2 class="alam-title">Alam Indonesia yang Memukau</h2>
    <p class="alam-sub">Dari hutan hujan Kalimantan hingga karang Raja Ampat — setiap sudut adalah keajaiban</p>
  </div>
  <div class="alam-mosaic">
    <div class="am-item am-a" onclick="go('detail',1)">
      <img src="raja ampat 1.jpeg" alt="Raja Ampat"/>
      <div class="am-ov"><div><div class="am-lbl">Raja Ampat</div><div class="am-sublbl">Papua Barat · Snorkeling & Diving</div></div></div>
    </div>
    <div class="am-item am-b" onclick="go('detail',7)">
      <img src="hutan kalimantan.jpeg" alt="Kalimantan"/>
      <div class="am-ov"><div><div class="am-lbl">Hutan Kalimantan</div><div class="am-sublbl">Kalimantan Tengah · Wildlife</div></div></div>
    </div>
    <div class="am-item am-c" onclick="go('detail',8)">
      <img src="danau toba.jpeg" alt="Sumatera"/>
      <div class="am-ov"><div><div class="am-lbl">Danau Toba</div><div class="am-sublbl">Sumatera Utara · Danau Vulkanik</div></div></div>
    </div>
    <div class="am-item am-d" onclick="go('detail',9)">
      <img src="tana toraja.jpeg" alt="Sulawesi"/>
      <div class="am-ov"><div><div class="am-lbl">Tana Toraja</div><div class="am-sublbl">Sulawesi · Budaya Unik</div></div></div>
    </div>
    <div class="am-item am-e" onclick="go('detail',3)">
      <img src="tanah lot 2.jpeg" alt="Bali"/>
      <div class="am-ov"><div><div class="am-lbl">Tanah Lot</div><div class="am-sublbl">Bali</div></div></div>
    </div>
    <div class="am-item am-f" onclick="go('detail',6)">
      <img src="komodo.jpeg" alt="Komodo"/>
      <div class="am-ov"><div><div class="am-lbl">Komodo</div><div class="am-sublbl">NTT</div></div></div>
    </div>
    <div class="am-item am-g" onclick="go('detail',2)">
      <img src="kawah ijen 1.jpeg" alt="Ijen"/>
      <div class="am-ov"><div><div class="am-lbl">Kawah Ijen</div></div></div>
    </div>
    <div class="am-item am-h" onclick="go('detail',4)">
      <img src="tumpak sewu.jpeg" alt="Tumpak Sewu"/>
      <div class="am-ov"><div><div class="am-lbl">Tumpak Sewu</div><div class="am-sublbl">Jawa Timur · Air Terjun</div></div></div>
    </div>
  </div>
  <div class="alam-foot">
    <p>Klik gambar untuk melihat detail destinasi</p>
    <button class="btn-fill" onclick="go('galeri')">Lihat Semua Foto →</button>
  </div>
</div>

<!-- VALUES -->
<div class="val-wrap">
  <div style="text-align:center;">
    <div class="eyebrow" style="color:var(--lime);justify-content:center;">✦ Nilai Kami</div>
    <h2 class="sttl" style="color:white;font-size:clamp(1.8rem,3.5vw,2.6rem);margin-top:8px;text-align:center;">Apa yang Mendorong Kami</h2>
  </div>
  <div class="val-grid">
    ${[['🌿','Berkelanjutan','Kami mempromosikan wisata bertanggung jawab yang menjaga kelestarian alam dan budaya lokal untuk generasi mendatang.'],
       ['🤝','Komunitas Lokal','Setiap rekomendasi kami mendukung usaha lokal — dari penginapan keluarga hingga pemandu wisata bersertifikat.'],
       ['🎯','Informasi Akurat','Semua konten diverifikasi oleh tim yang telah mengunjungi langsung setiap destinasi, bukan sekadar dari internet.'],
       ['✨','Inovasi','Kami terus berinovasi untuk memberikan pengalaman perencanaan perjalanan yang lebih baik dan personal.'],
       ['💚','Cinta Indonesia','Di balik setiap konten ada kecintaan tulus terhadap tanah air. Setiap sudut Indonesia layak dijelajahi.'],
       ['🔓','Aksesibel','Panduan untuk semua budget — dari backpacker hingga luxury traveler — agar wisata berkualitas dinikmati semua.']
    ].map(([ic,t,d])=>`<div class="vc reveal"><div class="vc-ic">${ic}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
  </div>
</div>

<!-- STATS -->
<div class="sa">
  <div class="sa-g reveal">
    <div><div class="sa-n" data-t="250000">0</div><div class="sa-l">Pengguna Aktif</div></div>
    <div><div class="sa-n" data-t="500">0</div><div class="sa-l">Destinasi Dikurasi</div></div>
    <div><div class="sa-n" data-t="34">0</div><div class="sa-l">Provinsi Tercakup</div></div>
    <div><div class="sa-n" data-t="4">0</div><div class="sa-l">Tahun Beroperasi</div></div>
  </div>
</div>

<!-- TEAM -->
<div style="padding:50px 50px;background:var(--cream);">
  <div class="eyebrow" style="color:var(--accent);">✦ Tim Kami</div>
  <h2 class="sttl" style="font-size:clamp(1.5rem,3vw,2.4rem);margin-bottom:0;">Orang-orang di Balik WisataNusantara</h2>
  <div class="team-grid">
    ${[['1.jpeg','Bima Arya','Founder & CEO','Traveler berpengalaman yang telah mengunjungi lebih dari 200 pulau di Indonesia.'],
       ['2.jpeg','Sari Dewi','Head of Content','Penulis perjalanan dengan 8 tahun pengalaman, spesialis Bali dan Nusa Tenggara.'],
       ['3.jpeg','Reza Fauzi','Lead Photographer','Fotografer alam yang karyanya telah tampil di National Geographic Indonesia.'],
       ['4.jpeg','Nadia Putri','Product & Tech','Engineer yang membangun sistem perencanaan perjalanan dan fitur platform kami.'],
    ].map(([img,nm,rl,bi])=>`
      <div class="tc reveal">
        <img class="tc-img" src="${img}" alt="${nm}" loading="lazy"/>
        <div class="tc-body"><div class="tc-name">${nm}</div><div class="tc-role">${rl}</div><div class="tc-bio">${bi}</div></div>
      </div>`).join('')}
  </div>
</div>

<!-- CONTACT -->
<div class="contact-sec" id="kontak">
  <div style="text-align:center;margin-bottom:42px;">
    <div class="eyebrow" style="color:var(--accent);justify-content:center;">✦ Hubungi Kami</div>
    <h2 class="sttl" style="font-size:clamp(1.8rem,3.5vw,2.6rem);margin-top:8px;">Ada Pertanyaan atau Kolaborasi?</h2>
  </div>
  <div class="contact-grid">
    <div class="reveal">
      <p class="sbdy" style="margin-bottom:26px;">Kami senang mendengar dari kamu — pertanyaan destinasi, kolaborasi konten, atau berbagi cerita perjalananmu.</p>
      ${[['📧','Email','info@wisatanusantara.id'],['📱','WhatsApp','+62 821-2391-2917'],['📍','Kantor','Jl. Kebayoran Baru No. 12, Palembang'],['🕐','Jam Kerja','Senin–Jumat, 09.00–18.00 WIB']].map(([ic,lb,vl])=>`
      <div class="ci"><div class="ci-ic">${ic}</div><div><div class="ci-lb">${lb}</div><div class="ci-vl">${vl}</div></div></div>`).join('')}
    </div>
    <div class="cform reveal d2" id="cform-wrap">
      <div class="cfg"><label>Nama Lengkap</label><input type="text" id="c-name" placeholder="Nama kamu..."/></div>
      <div class="cfg"><label>Email</label><input type="email" id="c-email" placeholder="email@kamu.com"/></div>
      <div class="cfg"><label>Topik</label><select id="c-topik"><option>Pertanyaan Destinasi</option><option>Kolaborasi & Partnership</option><option>Media & Press</option><option>Feedback & Saran</option></select></div>
      <div class="cfg"><label>Pesan</label><textarea id="c-pesan" placeholder="Tulis pesanmu di sini..."></textarea></div>
      <button class="btn-send" onclick="sendMsg()">Kirim Pesan →</button>
    </div>
  </div>
</div>
${rFt()}`;
}

function sendMsg(){
  const n=document.getElementById('c-name')?.value.trim();
  const e=document.getElementById('c-email')?.value.trim();
  const topik=document.getElementById('c-topik')?.value||'';
  const p=document.getElementById('c-pesan')?.value.trim();
  if(!n||!e||!p){showToast('⚠️ Harap isi semua field dulu ya!','var(--amber)');return;}
  if(!e.includes('@')){showToast('⚠️ Format email tidak valid!','var(--amber)');return;}
  const now=new Date();
  const tgl=now.toLocaleDateString('id-ID',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  const jam=now.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  const ticket='WN-'+Math.floor(100000+Math.random()*900000);
  const wrap=document.getElementById('cform-wrap');
  if(wrap){
    wrap.innerHTML=`
      <div style="text-align:center;padding:14px 0 10px;">
        <div style="width:68px;height:68px;border-radius:50%;background:linear-gradient(135deg,var(--bright),var(--accent));display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 18px;box-shadow:0 8px 24px rgba(71,168,120,.32);">✓</div>
        <h3 style="font-family:var(--serif);font-size:22px;font-weight:600;color:var(--forest);margin-bottom:8px;">Pesan Berhasil Terkirim!</h3>
        <p style="font-size:14px;color:var(--t3);line-height:1.7;">Terima kasih, <strong style="color:var(--t1);">${n}</strong>!<br/>Kami akan membalas ke <strong style="color:var(--t1);">${e}</strong><br/>dalam 1×24 jam kerja.</p>
      </div>
      <div style="background:var(--palelt);border:1px solid var(--sage);border-radius:18px;padding:20px 22px;margin-top:22px;">
        <div style="font-size:11px;font-weight:700;color:var(--accent);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px;">Ringkasan Pesan</div>
        <div style="display:flex;flex-direction:column;gap:0;">
          ${[['👤 Pengirim',n],['📧 Email',e],['📌 Topik',topik],['📅 Terkirim',tgl+', '+jam],['🎫 No. Tiket',ticket]].map(([lb,vl])=>`
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;font-size:13.5px;padding:9px 0;border-bottom:1px solid var(--pale);">
            <span style="color:var(--t3);font-weight:500;white-space:nowrap;">${lb}</span>
            <span style="color:var(--forest);font-weight:600;text-align:right;word-break:break-word;">${vl}</span>
          </div>`).join('')}
          <div style="padding:9px 0;">
            <span style="font-size:13px;color:var(--t3);font-weight:500;">✉️ Isi Pesan</span>
            <p style="color:var(--t2);margin-top:6px;font-size:13.5px;line-height:1.68;font-style:italic;border-left:2px solid var(--sage);padding-left:12px;">"${p}"</p>
          </div>
        </div>
        <div style="margin-top:14px;font-size:12px;color:var(--t4);text-align:center;">Simpan nomor tiket <strong style="color:var(--accent);">${ticket}</strong> untuk referensi.</div>
      </div>
      <button onclick="resetForm()" style="width:100%;margin-top:16px;padding:12px;border-radius:12px;background:transparent;border:1.5px solid var(--stone);color:var(--t2);font-family:var(--body);font-size:14px;font-weight:600;cursor:pointer;transition:all .2s;" onmouseover="this.style.borderColor='var(--accent)';this.style.color='var(--accent)'" onmouseout="this.style.borderColor='var(--stone)';this.style.color='var(--t2)'">← Kirim Pesan Lain</button>
    `;
    wrap.scrollIntoView({behavior:'smooth',block:'center'});
  }
  showToast('Pesan terkirim! Cek email kamu 📬');
}
function resetForm(){
  const wrap=document.getElementById('cform-wrap');
  if(wrap){
    wrap.innerHTML=`
      <div class="cfg"><label>Nama Lengkap</label><input type="text" id="c-name" placeholder="Nama kamu..."/></div>
      <div class="cfg"><label>Email</label><input type="email" id="c-email" placeholder="email@kamu.com"/></div>
      <div class="cfg"><label>Topik</label><select id="c-topik"><option>Pertanyaan Destinasi</option><option>Kolaborasi & Partnership</option><option>Media & Press</option><option>Feedback & Saran</option></select></div>
      <div class="cfg"><label>Pesan</label><textarea id="c-pesan" placeholder="Tulis pesanmu di sini..."></textarea></div>
      <button class="btn-send" onclick="sendMsg()">Kirim Pesan →</button>
    `;
  }
}

// ════════════════════════
// DESTINASI
// ════════════════════════
function rDest(){
  return`
<div class="ph">
  <div class="ph-bg"><img src="destinasi.jpeg" alt=""/></div>
  <div class="ph-overlay"></div>
  <div class="ph-inner">
    <p class="ph-tag">✦ Temukan Petualanganmu</p>
    <h1 class="ph-h">Destinasi Wisata <em>Indonesia</em></h1>
    <p class="ph-sub">Dari pantai tropis hingga gunung berapi aktif — temukan destinasi impian yang menunggumu.</p>
  </div>
</div>
<div class="bc"><a onclick="go('home')">🏠 Beranda</a><sep>/</sep><span class="cur">Destinasi</span></div>
<div class="toolbar">
  <div class="si"><span style="color:var(--t4);font-size:14px;">🔍</span><input type="text" id="ds" placeholder="Cari destinasi atau lokasi..." oninput="applyDF()"/></div>
  <div class="ftabs">
    <button class="ft ${dkat==='semua'?'on':''}" onclick="setDK(this,'semua')">Semua</button>
    <button class="ft ${dkat==='alam'?'on':''}" onclick="setDK(this,'alam')">🌿 Alam</button>
    <button class="ft ${dkat==='pantai'?'on':''}" onclick="setDK(this,'pantai')">🏖 Pantai</button>
    <button class="ft ${dkat==='budaya'?'on':''}" onclick="setDK(this,'budaya')">🏛 Budaya</button>
    <button class="ft ${dkat==='petualangan'?'on':''}" onclick="setDK(this,'petualangan')">🧗 Petualangan</button>
  </div>
  <select id="dp" class="ssort" onchange="applyDF()">
    <option value="">Semua Pulau</option>
    <option>Bali</option><option>Jawa</option><option>Sumatera</option>
    <option>Sulawesi</option><option>Papua</option><option>Kalimantan</option><option>NTT</option>
  </select>
  <select id="dsort" class="ssort" onchange="applyDF()">
    <option value="">Default</option>
    <option value="rating">Rating Tertinggi</option>
    <option value="name">Nama A–Z</option>
  </select>
</div>
<div class="dest-sec">
  <div class="dcnt" id="dcnt"></div>
  <div class="dgrid" id="dgrid">${buildDC(DEST)}</div>
</div>
${rFt()}`;
}

function getFilt(q='',p='',s=''){
  let list=DEST.filter(d=>{
    const mk=dkat==='semua'||d.kat.includes(dkat);
    const mq=!q||d.name.toLowerCase().includes(q.toLowerCase())||d.loc.toLowerCase().includes(q.toLowerCase());
    const mp=!p||d.pulau===p;
    return mk&&mq&&mp;
  });
  if(s==='rating') list.sort((a,b)=>parseFloat(b.rating)-parseFloat(a.rating));
  else if(s==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function buildDC(list){
  setTimeout(()=>{const el=document.getElementById('dcnt');if(el)el.innerHTML=`Menampilkan <strong>${list.length}</strong> destinasi`;},0);
  if(!list.length) return`<div class="no-r"><div style="font-size:42px;margin-bottom:12px;">🔍</div><p style="font-size:15px;color:var(--t3);">Tidak ada destinasi ditemukan.</p></div>`;
  return list.map((d,i)=>`
    <div class="dc reveal" id="dc-${d.id}" onclick="go('detail',${d.id})" style="animation-delay:${i*.07}s">
      <div class="dc-iw">
        <img class="dc-img" src="${d.thumb}" alt="${d.name}" loading="lazy"/>
        ${d.badge?`<span class="dc-bdg ${d.bc}">${d.badge}</span>`:''}
        <div class="dc-fav" onclick="event.stopPropagation();showToast('Ditambahkan ke favorit ❤️')">♡</div>
      </div>
      <div class="dc-body">
        <div class="dc-loc">📍 ${d.loc}</div>
        <div class="dc-name">${d.name}</div>
        <div class="dc-desc">${d.desc}</div>
        <div class="dc-meta"><span class="dmi">🗓 ${d.bestTime}</span><span class="dmi">⏱ ${d.durasi}</span></div>
        <div class="dc-foot" style="margin-top:11px;">
          <div class="dc-star">★ ${d.rating}</div>
          <span class="dc-cta">Selengkapnya →</span>
        </div>
      </div>
    </div>`).join('');
}
function setDK(btn,kat){
  dkat=kat;
  document.querySelectorAll('.ft').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  applyDF();
}
function applyDF(){
  const q=document.getElementById('ds')?.value||'';
  const p=document.getElementById('dp')?.value||'';
  const s=document.getElementById('dsort')?.value||'';
  const list=getFilt(q,p,s);
  const g=document.getElementById('dgrid');
  if(!g) return;
  g.innerHTML=buildDC(list);
  initReveal();
  const el=document.getElementById('dcnt');
  if(el) el.innerHTML=`Menampilkan <strong>${list.length}</strong> destinasi`;
  if(q.trim()&&list.length>0){
    setTimeout(()=>{
      const card=document.getElementById('dc-'+list[0].id);
      if(card){card.classList.add('match');card.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>card.classList.remove('match'),2400);}
    },200);
  }
}

// ════════════════════════
// DETAIL
// ════════════════════════
function rDetail(){
  const d=DEST.find(x=>x.id===did)||DEST[0];
  const rel=DEST.filter(x=>x.id!==d.id).slice(0,3);
  return`
<div class="dhero">
  <img src="${d.img}" alt="${d.name}"/>
  <div class="dh-ov"></div>
  <div class="dh-info">
    <div class="dhl"><h1>${d.name}</h1><div class="dhl-loc">📍 ${d.loc}</div></div>
    <div class="dh-stats">
      <div class="dhs"><div class="dhs-v">★ ${d.rating}</div><div class="dhs-l">Rating</div></div>
      <div class="dhs"><div class="dhs-v" style="font-size:.88rem;">${d.bestTime}</div><div class="dhs-l">Best Time</div></div>
      <div class="dhs"><div class="dhs-v" style="font-size:.88rem;">${d.durasi}</div><div class="dhs-l">Durasi</div></div>
    </div>
  </div>
</div>
<div class="bc"><a onclick="go('home')">🏠 Beranda</a><sep>/</sep><a onclick="go('destinasi')">Destinasi</a><sep>/</sep><span class="cur">${d.name}</span></div>
<div class="dl">
  <div>
    <div class="dtags">${d.tags.map(t=>`<span class="dtag">${t}</span>`).join('')}</div>
    <p class="dd2">${d.descL||d.desc}</p>
    <div class="dsec">📋 Informasi Kunjungan</div>
    <div class="ig">
      <div class="ic2"><div class="lb2">📍 Lokasi</div><div class="vl2">${d.loc}</div></div>
      <div class="ic2"><div class="lb2">🗓 Waktu Terbaik</div><div class="vl2">${d.bestTime}</div></div>
      <div class="ic2"><div class="lb2">⏱ Durasi Ideal</div><div class="vl2">${d.durasi}</div></div>
      <div class="ic2"><div class="lb2">💰 Estimasi Budget</div><div class="vl2">${d.budget}</div></div>
    </div>
    <div class="dsec">💡 Tips Spesifik</div>
    <div class="tl2">${d.tips.map((t,i)=>`<div class="tr2"><div class="tn2">${i+1}</div><p>${t}</p></div>`).join('')}</div>
    <div class="dsec">📸 Foto Destinasi</div>
    <div class="gm2">${d.galeri.map((g,i)=>`<img src="${g}" alt="${d.name}" loading="lazy" onclick="openLBArr(${i},[${d.galeri.map(x=>`'${x}'`).join(',')}],'${d.name}','${d.loc}')"/>`).join('')}</div>
    <div style="padding:34px 0 16px;">
      <h2 style="font-family:var(--serif);font-size:1.75rem;font-weight:600;margin-bottom:4px;color:var(--t1);">Destinasi Lainnya</h2>
      <p style="font-size:13.5px;color:var(--t3);margin-bottom:20px;">Eksplorasi lebih banyak keajaiban Indonesia</p>
      <div class="rg2">${rel.map(r=>`<div class="rc2" onclick="go('detail',${r.id})"><img src="${r.thumb}" alt="${r.name}" loading="lazy"/><div class="rc2-b"><div class="rc2-n">${r.name}</div><div class="rc2-l">📍 ${r.loc} · ★ ${r.rating}</div></div></div>`).join('')}</div>
    </div>
  </div>
  <div class="ps">
    <div class="pc">
      <div class="pc-head"><h3>🗺️ Rencanakan Perjalanan</h3><p>Buat itinerary personal untuk ${d.name}</p></div>
      <div class="pf">
        <div class="pg"><label>Jumlah Hari</label><select id="pd"><option value="1">1 Hari</option><option value="2">2 Hari 1 Malam</option><option value="3" selected>3 Hari 2 Malam</option><option value="5">5 Hari 4 Malam</option><option value="7">7 Hari 6 Malam</option></select></div>
        <div class="pg"><label>Rombongan</label><select id="pp"><option value="1">Solo (1 orang)</option><option value="2" selected>Berdua (2 orang)</option><option value="4">Keluarga (4 orang)</option><option value="6">Grup Kecil (6 orang)</option></select></div>
        <div class="pg"><label>Gaya Perjalanan</label><select id="pst"><option value="budget">🎒 Backpacker</option><option value="comfort" selected>😊 Comfort</option><option value="luxury">💎 Luxury</option></select></div>
        <div class="pg"><label>Minat Utama</label><select id="pin"><option value="alam">🌿 Alam & Petualangan</option><option value="budaya">🎭 Budaya & Sejarah</option><option value="kuliner">🍜 Kuliner</option><option value="fotografi">📸 Fotografi</option><option value="relaksasi">🧘 Relaksasi</option></select></div>
        <button class="bpl" onclick="buildPlan(${d.id})">🗺️ Buat Rencana Perjalanan</button>
      </div>
      <div class="pr" id="pr">
        <div class="pr-badge">✦ Rencana Perjalananmu</div>
        <div id="prc"></div>
      </div>
    </div>
  </div>
</div>
${rFt()}`;
}
function buildPlan(destId){
  const d=DEST.find(x=>x.id==destId)||DEST[0];
  const days=parseInt(document.getElementById('pd').value);
  const people=parseInt(document.getElementById('pp').value);
  const sv=document.getElementById('pst').value;
  const interest=document.getElementById('pin').value;
  const sm={budget:{t:[200000,400000],h:[150000,300000],f:[50000,100000],tk:[50000,150000]},comfort:{t:[500000,1000000],h:[400000,800000],f:[100000,200000],tk:[150000,300000]},luxury:{t:[1500000,3000000],h:[1200000,2500000],f:[300000,600000],tk:[300000,600000]}};
  const s=sm[sv];const fmt=n=>'Rp '+n.toLocaleString('id-ID');const rng=(a,b)=>fmt(a)+' – '+fmt(b);
  const tL=s.t[0]+s.h[0]*Math.max(days-1,1)+s.f[0]*days*people+s.tk[0];
  const tH=s.t[1]+s.h[1]*Math.max(days-1,1)+s.f[1]*days*people+s.tk[1];
  const acts={alam:[['05.00','Persiapan & sarapan ringan'],['07.00','Pendakian / trekking utama'],['10.00','Eksplorasi alam & spot foto'],['12.30','Makan siang di warung lokal'],['14.00','Aktivitas air / snorkeling'],['17.00','Sunset view point'],['19.00','Makan malam & istirahat']],budaya:[['07.00','Sarapan di penginapan'],['09.00','Kunjungi situs budaya utama'],['11.00','Tur keliling dengan guide lokal'],['12.30','Makan siang kuliner khas'],['14.00','Museum / workshop kerajinan'],['16.30','Pasar tradisional / oleh-oleh'],['19.00','Makan malam & pertunjukan seni']],kuliner:[['07.30','Sarapan di warung legendaris'],['09.30','Tur kuliner pagi & pasar'],['12.00','Makan siang restoran khas'],['15.00','Wisata kota & belanja'],['17.30','Jajan sore street food'],['19.30','Dinner di restoran terbaik']],fotografi:[['05.30','Golden hour & sunrise'],['08.00','Sarapan & eksplorasi spot foto'],['10.00','Sesi foto landscape'],['12.30','Makan siang & editing'],['15.00','Aktivitas sore'],['17.00','Sunset photography'],['20.00','Night photography']],relaksasi:[['08.30','Bangun santai & sarapan'],['10.30','Spa & perawatan'],['13.00','Makan siang santai'],['15.00','Pantai / kolam renang'],['17.30','Sunset & kopi sore'],['20.00','Dinner & relaksasi']]};
  const steps=acts[interest]||acts.alam;
  const titles=['Eksplorasi Utama','Petualangan Lanjutan','Hari Santai','Menjelajah Lebih Jauh','Kenangan Terakhir','Alam Bebas','Perpisahan'];
  const itin=Array.from({length:days},(_,i)=>({hari:`Hari ${i+1}`,judul:titles[i%titles.length],steps}));
  const tips=d.tips.concat(['Cek cuaca sebelum berangkat','Simpan nomor darurat lokal di HP','Hormati adat dan budaya setempat']);
  document.getElementById('prc').innerHTML=`
    <div class="prb"><h4>💰 Estimasi Budget (${people} orang, ${days} hari)</h4>
      ${[['Transportasi (PP)',rng(s.t[0],s.t[1])],['Akomodasi ('+Math.max(days-1,1)+' malam)',rng(s.h[0]*Math.max(days-1,1),s.h[1]*Math.max(days-1,1))],['Konsumsi ('+days+'h × '+people+'org)',rng(s.f[0]*days*people,s.f[1]*days*people)],['Tiket & Aktivitas',rng(s.tk[0],s.tk[1])],['💰 Total Perkiraan',rng(tL,tH)]].map((r,i)=>`<div class="prr" style="${i===4?'font-weight:700;color:var(--forest);font-size:14px;':''}">${r[0]}<span>${r[1]}</span></div>`).join('')}</div>
    <div class="prb"><h4>💡 Tips untuk ${d.name}</h4>
      ${tips.slice(0,4).map((t,i)=>`<div class="prt"><div class="prtn">${i+1}</div><span>${t}</span></div>`).join('')}</div>
    <div class="prb"><h4>🗓️ Itinerary Harian</h4>
      ${itin.map(day=>`<div class="prd"><div class="prdt">📅 ${day.hari} — ${day.judul}</div>${day.steps.map(s=>`<div class="prst"><div class="prtm">${s[0]}</div><div>${s[1]}</div></div>`).join('')}</div>`).join('')}</div>`;
  document.getElementById('pr').classList.add('show');
  setTimeout(()=>document.getElementById('pr').scrollIntoView({behavior:'smooth',block:'start'}),150);
}

// ════════════════════════
// GALERI
// ════════════════════════
function rGaleri(){
  const list=gkat==='semua'?GAL:GAL.filter(g=>g.kat===gkat);lbList=list;
  return`
<div class="ph" style="background:var(--ink);">
  <div class="ph-bg"><img src="galeri.jpeg" alt=""/></div>
  <div class="ph-overlay"></div>
  <div class="ph-inner">
    <p class="ph-tag">✦ Visual Nusantara</p>
    <h1 class="ph-h">Keindahan <em>Indonesia</em><br/>dalam Bingkai</h1>
    <p class="ph-sub">Ribuan momen menakjubkan diabadikan untuk menginspirasi perjalananmu.</p>
  </div>
</div>
<div class="bc"><a onclick="go('home')">🏠 Beranda</a><sep>/</sep><span class="cur">Galeri</span></div>
<div class="gfb">
  <span class="gfl">Filter:</span>
  <button class="gfbtn ${gkat==='semua'?'on':''}" onclick="setGK(this,'semua')">Semua</button>
  <button class="gfbtn ${gkat==='alam'?'on':''}" onclick="setGK(this,'alam')">🌿 Alam</button>
  <button class="gfbtn ${gkat==='pantai'?'on':''}" onclick="setGK(this,'pantai')">🏖 Pantai</button>
  <button class="gfbtn ${gkat==='budaya'?'on':''}" onclick="setGK(this,'budaya')">🏛 Budaya</button>
  <button class="gfbtn ${gkat==='petualangan'?'on':''}" onclick="setGK(this,'petualangan')">🧗 Petualangan</button>
</div>
<div class="gs">
  <div class="masonry" id="masonry">${buildMas(list)}</div>
</div>
${rFtDark()}`;
}
function buildMas(list){return list.map((g,i)=>`<div class="mi" onclick="openLBSim(${i})"><img src="${g.img}" alt="${g.name}" loading="lazy"/><div class="mi-ov"><div><div class="mi-n">${g.name}</div><div class="mi-l">📍 ${g.loc}</div>${g.did?`<span class="mi-lnk" onclick="event.stopPropagation();go('detail',${g.did})">Lihat destinasi →</span>`:''}</div></div></div>`).join('');}
function setGK(btn,kat){gkat=kat;document.querySelectorAll('.gfbtn').forEach(b=>b.classList.remove('on'));btn.classList.add('on');const list=kat==='semua'?GAL:GAL.filter(g=>g.kat===kat);lbList=list;document.getElementById('masonry').innerHTML=buildMas(list);}

// ════════════════════════
// TIPS
// ════════════════════════
function rTips(){
  const faqs=[{q:'Apakah perlu visa untuk wisata domestik Indonesia?',a:'Tidak, wisata domestik tidak memerlukan visa. Cukup KTP yang masih berlaku. Untuk WNA, cek kebijakan visa di website imigrasi.go.id.'},
    {q:'Berapa budget minimum per hari untuk backpacker?',a:'Backpacker bisa bertahan dengan Rp 200.000–400.000/hari (hostel, warung lokal, transportasi umum). Di Bali dan kota besar anggarkan Rp 350.000–600.000/hari.'},
    {q:'Aman berwisata solo sebagai wanita di Indonesia?',a:'Indonesia umumnya aman untuk solo traveler wanita. Destinasi populer seperti Bali, Yogyakarta, dan Lombok sangat ramah. Selalu beritahu seseorang rencana perjalananmu.'},
    {q:'Apa aplikasi wajib untuk wisata di Indonesia?',a:'Gojek/Grab untuk transportasi, Traveloka untuk tiket & hotel, Google Maps untuk navigasi, Maps.me untuk offline maps.'},
    {q:'Kapan waktu terbaik mengunjungi Bali?',a:'April–Oktober adalah musim kemarau dan waktu ideal. Shoulder season terbaik April–Juni dan September–Oktober — cuaca bagus tapi tidak terlalu ramai.'}];
  const cats=[{ic:'📋',t:'Persiapan Sebelum Berangkat',s:'Semua yang perlu disiapkan jauh sebelum hari H',tips:[{ic:'🪪',h:'Dokumen Perjalanan',p:'Pastikan KTP/paspor berlaku min. 6 bulan. Fotokopi semua dokumen dan simpan terpisah.',tag:'Wajib'},{ic:'🏥',h:'Asuransi Perjalanan',p:'Ambil asuransi yang menanggung evakuasi medis — sangat penting untuk destinasi terpencil.',tag:'Dianjurkan'},{ic:'💉',h:'Vaksin & Kesehatan',p:'Vaksin hepatitis A, tifoid dianjurkan. Konsultasikan anti-malaria H-2 minggu sebelum berangkat.',tag:'Kesehatan'},{ic:'📱',h:'Aplikasi Wajib',p:'Install Gojek/Grab, Traveloka, Maps.me (offline), dan Google Translate.',tag:'Teknologi'}]},
    {ic:'🚌',t:'Transportasi & Mobilitas',s:'Cara paling efisien berpindah di Indonesia',tips:[{ic:'✈️',h:'Penerbangan Domestik',p:'Pesan 2–4 minggu lebih awal. Lion Air & Citilink untuk budget, Garuda & Batik Air lebih nyaman.'},{ic:'🛥️',h:'Kapal & Ferry',p:'Untuk kepulauan seperti Raja Ampat dan Komodo, pesan tiket PELNI jauh hari.'},{ic:'🛵',h:'Sewa Motor',p:'Cara terbaik eksplorasi Bali, Lombok. Rp 60–120 ribu/hari. Wajib punya SIM.'},{ic:'🚗',h:'Sewa Mobil + Sopir',p:'Untuk grup 4+ orang lebih hemat. Sopir lokal sekaligus jadi guide informal.'}]},
    {ic:'💰',t:'Keuangan & Anggaran',s:'Atur budget perjalananmu dengan cerdas',tips:[{ic:'💱',h:'Tukar Uang',p:'Gunakan money changer resmi. Hindari tukar di bandara. Rate terbaik ada di Kuta Bali.'},{ic:'🏧',h:'ATM & Kartu',p:'BCA dan Mandiri punya jaringan ATM terluas. Bawa tunai untuk daerah terpencil.'},{ic:'🍜',h:'Hemat Makan',p:'Warung lokal 3x lebih murah dari restoran turis. Nasi campur Rp 15–30 ribu.'},{ic:'🎪',h:'Tiket & Retribusi',p:'Banyak objek wisata punya harga berbeda WNI/WNA. Cek website resmi dulu.'}]}];
  return`
<div class="ph">
  <div class="ph-bg"><img src="tips.jpeg" alt=""/></div>
  <div class="ph-overlay"></div>
  <div class="ph-inner">
    <p class="ph-tag">✦ Panduan Perjalanan</p>
    <h1 class="ph-h">Tips Wisata <em>Indonesia</em></h1>
    <p class="ph-sub">Persiapkan perjalananmu dengan panduan lengkap dari para traveler berpengalaman.</p>
  </div>
</div>
<div class="bc"><a onclick="go('home')">🏠 Beranda</a><sep>/</sep><span class="cur">Tips</span></div>
<div class="tips-main">
  ${cats.map(c=>`
    <div class="tcat reveal">
      <div class="tc-hd"><div class="tc-ic">${c.ic}</div><div><h2>${c.t}</h2><p>${c.s}</p></div></div>
      <div class="tg2">${c.tips.map(t=>`<div class="tcard"><div class="tcd"><span class="tic">${t.ic}</span><h3>${t.h}</h3></div><p>${t.p}</p>${t.tag?`<span class="tp">${t.tag}</span>`:''}</div>`).join('')}</div>
    </div>`).join('')}
  <div class="calsec reveal">
    <div class="calt">📅 Kalender Terbaik Wisata</div>
    <div class="cals">Panduan bulan terbaik berdasarkan cuaca dan kepadatan wisatawan</div>
    <div class="mg">${[['Jan','y','r'],['Feb','y','y'],['Mar','g','y'],['Apr','g','g'],['Mei','g','g'],['Jun','g','g'],['Jul','g','r'],['Agu','g','r'],['Sep','g','g'],['Okt','g','y'],['Nov','y','y'],['Des','y','r']].map(([m,c1,c2])=>`<div class="mc2"><div class="mn2">${m}</div><div class="mds"><div class="dot ${c1}"></div><div class="dot ${c2}"></div></div></div>`).join('')}</div>
    <div class="leg"><div class="li"><div class="ld" style="background:var(--lime)"></div>Cuaca Baik</div><div class="li"><div class="ld" style="background:var(--gold)"></div>Cukup Baik</div><div class="li"><div class="ld" style="background:#e05c5c"></div>Ramai / Hujan</div></div>
  </div>
  <div class="faq-s reveal">
    <div class="fq-t">❓ Pertanyaan Umum</div>
    ${faqs.map((f,i)=>`<div class="fi" id="fq${i}"><div class="fq" onclick="tF(${i})">${f.q}<span class="fchev">▼</span></div><div class="fa">${f.a}</div></div>`).join('')}
  </div>
</div>
${rFt()}`;
}
function tF(i){document.getElementById('fq'+i).classList.toggle('open')}

// ═══════════════════════════════════════
// REVIEW PAGE
// ═══════════════════════════════════════
const REVIEWS_DATA = [
  {id:1,destId:1,name:'Andi Wijaya',avatar:'👨‍💼',asal:'Jakarta',rating:5,tanggal:'12 Apr 2025',judul:'Surga yang Nyata!',isi:'Raja Ampat benar-benar beyond expectations. Visibility air mencapai 30 meter, terumbu karang masih sangat terjaga. Kami snorkeling 3x sehari dan tidak pernah bosan. Akomodasi di homestay lokal sangat ramah meski sederhana.',suka:42,verified:true},
  {id:2,destId:3,name:'Sinta Maharani',avatar:'👩‍🦱',asal:'Bandung',rating:5,tanggal:'3 Mar 2025',judul:'Sunset Tanah Lot = Magis',isi:'Tidak ada kata lain selain magis untuk menggambarkan sunset di Tanah Lot. Silhuet pura di balik langit jingga kemerahan — satu momen yang akan saya ingat seumur hidup. Datanglah jam 17.00 untuk spot terbaik.',suka:38,verified:true},
  {id:3,destId:2,name:'Budi Santoso',avatar:'👨‍🔧',asal:'Surabaya',rating:4,tanggal:'22 Feb 2025',judul:'Pengalaman Blue Fire yang Tak Terlupakan',isi:'Pendakian malam jam 01.00 memang berat, tapi sepadan 100%. Api biru di kegelapan malam adalah pemandangan paling unik yang pernah saya lihat. Tips: bawa masker gas sendiri yang lebih baik, dan jaket tebal karena sangat dingin.',suka:29,verified:true},
  {id:4,destId:5,name:'Dewi Rahayu',avatar:'👩‍🏫',asal:'Yogyakarta',rating:5,tanggal:'14 Jan 2025',judul:'Warisan Dunia yang Memukau',isi:'Borobudur saat sunrise dengan kabut tipis di sekeliling adalah pemandangan luar biasa. Paket sunrise worth it banget! Guide resmi juga sangat informatif menjelaskan sejarah dan makna setiap relief. Highly recommended!',suka:55,verified:true},
  {id:5,destId:6,name:'Reza Permana',avatar:'👨‍🎨',asal:'Bali',rating:5,tanggal:'5 Des 2024',judul:'Komodo Lebih Dari Sekadar Kadal',isi:'Banyak orang hanya tahu komodo, tapi Taman Nasional ini jauh lebih dari itu. Pink Beach dan snorkeling di Crystal Rock adalah highlight trip saya. Mantan manta ray di permukaan bikin berdebar! Perlu 4-5 hari untuk explore secara maksimal.',suka:47,verified:false},
  {id:6,destId:4,name:'Lisa Hartono',avatar:'👩‍💻',asal:'Malang',rating:5,tanggal:'18 Nov 2024',judul:'Niagara-nya Indonesia, Serius!',isi:'Tumpak Sewu memang layak dijuluki Niagara Indonesia. Trekking ke canyon bawah air terjun adalah yang paling mendebarkan — basah kuyup tapi tidak peduli. Guide lokal Pak Yanto sangat membantu dan bercerita banyak tentang sejarah lokal.',suka:33,verified:true},
];

let activeDestFilter = 'semua';
let activeSortFilter = 'terbaru';
let showFormDest = null;
let reviewLikes = {};
let userReviews = [];

function renderReview() {
  const avgAll = (REVIEWS_DATA.reduce((s,r)=>s+r.rating,0)/REVIEWS_DATA.length).toFixed(1);
  const dist = [5,4,3,2,1].map(n=>({n, count:REVIEWS_DATA.filter(r=>r.rating===n).length}));
  return `
  <div class="page-hero" style="--hero-img:url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1400&q=50')">
    <div class="page-hero-inner">
      <p class="page-hero-tag">✦ Cerita Para Wisatawan</p>
      <h1 class="page-hero-title">Review & <em>Pengalaman</em></h1>
      <p class="page-hero-sub">Temukan ulasan jujur dari ribuan wisatawan yang telah menjelajahi keindahan Nusantara.</p>
    </div>
  </div>
  <div class="breadcrumb"><a onclick="navigate('home')">🏠 Beranda</a><span>/</span><span class="current">Review</span></div>

  <!-- SUMMARY STATS -->
  <section style="background:white;padding:50px 60px;">
    <div style="display:grid;grid-template-columns:280px 1fr auto;gap:50px;align-items:center;max-width:960px;margin:0 auto;" class="review-summary-grid">
      <div style="text-align:center;" class="reveal">
        <div style="font-family:'Playfair Display',serif;font-size:5rem;font-weight:900;color:var(--green-main);line-height:1;">${avgAll}</div>
        <div style="font-size:28px;color:var(--gold);margin:6px 0;">${'⭐'.repeat(5)}</div>
        <div style="font-size:13px;color:var(--text-light);">${REVIEWS_DATA.length + userReviews.length} total ulasan</div>
      </div>
      <div class="reveal" style="flex:1;">
        ${dist.map(d=>{
          const total = REVIEWS_DATA.length + userReviews.length;
          const pct = total ? Math.round(d.count/total*100) : 0;
          return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
            <span style="font-size:13px;font-weight:600;min-width:36px;color:var(--text-mid);">${d.n} ⭐</span>
            <div style="flex:1;height:8px;background:#eef5f0;border-radius:10px;overflow:hidden;">
              <div style="width:${pct}%;height:100%;background:var(--green-bright);border-radius:10px;transition:width .8s ease;"></div>
            </div>
            <span style="font-size:12px;color:var(--text-light);min-width:28px;">${d.count}</span>
          </div>`;
        }).join('')}
      </div>
      <div class="reveal" style="text-align:center;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px;">
          ${[['🏆','Top Rated','Raja Ampat'],['🔥','Trending','Kawah Ijen'],['✅','Verified','${REVIEWS_DATA.filter(r=>r.verified).length} Review'],['❤️','Total Suka','${REVIEWS_DATA.reduce((s,r)=>s+r.suka,0)}+']].map(([icon,label,val])=>`
          <div style="background:var(--green-pale);border-radius:14px;padding:14px 12px;text-align:center;">
            <div style="font-size:22px;">${icon}</div>
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text-light);margin:4px 0 2px;">${label}</div>
            <div style="font-size:12px;font-weight:700;color:var(--green-dark);">${val}</div>
          </div>`).join('')}
        </div>
        <button class="btn-primary" onclick="scrollToForm()">✍️ Tulis Review</button>
      </div>
    </div>
  </section>

  <!-- FILTER & SORT -->
  <div class="toolbar" style="top:64px;">
    <div class="filter-group">
      <button class="filter-tab ${activeDestFilter==='semua'?'active':''}" onclick="setRevDest(this,'semua')">Semua Destinasi</button>
      ${DESTINASI.slice(0,5).map(d=>`<button class="filter-tab ${activeDestFilter===String(d.id)?'active':''}" onclick="setRevDest(this,'${d.id}')">${d.name}</button>`).join('')}
    </div>
    <select class="sort-select" id="revSort" onchange="renderRevList()">
      <option value="terbaru">Terbaru</option>
      <option value="rating_tinggi">Rating Tertinggi</option>
      <option value="rating_rendah">Rating Terendah</option>
      <option value="suka">Paling Disukai</option>
    </select>
  </div>

  <!-- REVIEW LIST -->
  <section style="background:var(--cream);padding:44px 60px 30px;">
    <div id="rev-list" style="display:grid;grid-template-columns:1fr 1fr;gap:22px;max-width:1080px;margin:0 auto;">
      ${getRevCards()}
    </div>
    <div id="rev-count" style="text-align:center;margin-top:28px;font-size:13px;color:var(--text-light);"></div>
  </section>

  <!-- FORM SECTION -->
  <section id="tulis-review" style="background:white;padding:60px;">
    <div style="max-width:680px;margin:0 auto;">
      <div class="reveal" style="text-align:center;margin-bottom:36px;">
        <p class="section-tag" style="text-align:center;">✦ Bagikan Pengalamanmu</p>
        <h2 class="section-title" style="text-align:center;margin:0 auto 10px;">Tulis Ulasan Kamu</h2>
        <p style="color:var(--text-mid);font-size:14px;">Pengalamanmu bisa menginspirasi ribuan wisatawan lain!</p>
      </div>
      <div class="contact-form reveal" id="reviewForm">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
          <div class="cf-group"><label>Nama Kamu</label><input type="text" id="rf-name" placeholder="Nama lengkap..."/></div>
          <div class="cf-group"><label>Asal Kota</label><input type="text" id="rf-asal" placeholder="mis. Jakarta..."/></div>
        </div>
        <div class="cf-group"><label>Destinasi yang Dikunjungi</label>
          <select id="rf-dest" class="cf-group input" style="padding:11px 14px;border-radius:11px;border:1.5px solid #cee8d8;outline:none;font-family:'DM Sans',sans-serif;font-size:14px;color:var(--text-dark);background:white;width:100%;">
            ${DESTINASI.map(d=>`<option value="${d.id}">${d.name} — ${d.loc}</option>`).join('')}
          </select>
        </div>
        <div class="cf-group">
          <label>Rating</label>
          <div id="star-picker" style="display:flex;gap:8px;margin-top:4px;">
            ${[1,2,3,4,5].map(n=>`<span data-star="${n}" onclick="pickStar(${n})" style="font-size:32px;cursor:pointer;transition:transform .15s;filter:grayscale(1);">⭐</span>`).join('')}
          </div>
        </div>
        <div class="cf-group"><label>Judul Review</label><input type="text" id="rf-judul" placeholder="Ringkas pengalamanmu dalam satu kalimat..."/></div>
        <div class="cf-group"><label>Cerita Perjalananmu</label><textarea id="rf-isi" placeholder="Ceritakan pengalamanmu — apa yang paling berkesan, tips, hal yang perlu diperbaiki..." style="min-height:130px;"></textarea></div>
        <div style="display:flex;gap:12px;align-items:center;">
          <button class="btn-send" style="flex:1;" onclick="submitReview()">Kirim Review ✨</button>
          <button onclick="resetForm()" style="padding:13px 20px;border-radius:13px;border:1.5px solid #cee8d8;background:transparent;font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer;color:var(--text-mid);">Reset</button>
        </div>
        <div id="form-msg" style="display:none;margin-top:14px;padding:12px 16px;border-radius:11px;background:var(--green-pale);color:var(--green-main);font-size:14px;font-weight:600;text-align:center;"></div>
      </div>
    </div>
  </section>

  <!-- HIGHLIGHT QUOTES -->
  <section style="background:linear-gradient(135deg,var(--green-dark),var(--green-mid));padding:60px;">
    <div style="text-align:center;margin-bottom:40px;">
      <p class="section-tag" style="text-align:center;color:var(--green-bright);">✦ Kata Mereka</p>
      <h2 class="section-title" style="color:white;text-align:center;margin:0 auto;">Kutipan Berkesan</h2>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;max-width:960px;margin:0 auto;" class="quote-grid-resp">
      ${REVIEWS_DATA.slice(0,3).map(r=>`
      <div class="reveal" style="background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:28px 24px;">
        <div style="font-size:36px;color:var(--green-bright);font-family:'Playfair Display',serif;line-height:1;margin-bottom:12px;">"</div>
        <p style="color:rgba(255,255,255,.85);font-size:14px;line-height:1.75;font-style:italic;margin-bottom:18px;">${r.isi.substring(0,120)}…</p>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;font-size:20px;">${r.avatar}</div>
          <div><div style="color:white;font-weight:600;font-size:13px;">${r.name}</div><div style="color:rgba(255,255,255,.5);font-size:11px;">${r.asal} · ${'⭐'.repeat(r.rating)}</div></div>
        </div>
      </div>`).join('')}
    </div>
  </section>
  ${renderFooter()}`;
}

let pickedStar = 0;
function pickStar(n) {
  pickedStar = n;
  document.querySelectorAll('#star-picker span').forEach(s=>{
    const v = parseInt(s.dataset.star);
    s.style.filter = v<=n ? 'none' : 'grayscale(1)';
    s.style.transform = v<=n ? 'scale(1.15)' : 'scale(1)';
  });
}

function setRevDest(btn, val) {
  activeDestFilter = val;
  document.querySelectorAll('.filter-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderRevList();
}

function getRevList() {
  const sort = document.getElementById('revSort')?.value || 'terbaru';
  let all = [...REVIEWS_DATA, ...userReviews];
  if (activeDestFilter !== 'semua') all = all.filter(r=>String(r.destId)===activeDestFilter);
  if (sort==='rating_tinggi') all.sort((a,b)=>b.rating-a.rating);
  else if (sort==='rating_rendah') all.sort((a,b)=>a.rating-b.rating);
  else if (sort==='suka') all.sort((a,b)=>b.suka-a.suka);
  return all;
}

function getRevCards() {
  const list = getRevList();
  if (!list.length) return `<div style="grid-column:span 2;text-align:center;padding:60px;color:var(--text-light);"><div style="font-size:48px;margin-bottom:12px;">💬</div><p>Belum ada review untuk destinasi ini.</p><p style="margin-top:8px;font-size:13px;">Jadilah yang pertama memberi ulasan!</p></div>`;
  setTimeout(()=>{
    const cnt = document.getElementById('rev-count');
    if (cnt) cnt.textContent = `Menampilkan ${list.length} ulasan`;
  }, 0);
  return list.map((r,i)=>`
    <div class="tip-card reveal" style="animation-delay:${i*.07}s;border-left:none;padding:24px 26px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:11px;">
          <div style="width:46px;height:46px;border-radius:50%;background:var(--green-pale);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;">${r.avatar}</div>
          <div>
            <div style="font-weight:700;font-size:14px;color:var(--text-dark);">${r.name} ${r.verified?'<span style="font-size:10px;background:var(--green-bright);color:var(--green-dark);padding:1px 7px;border-radius:100px;font-weight:700;vertical-align:middle;">✓ Verified</span>':''}</div>
            <div style="font-size:12px;color:var(--text-light);">📍 ${r.asal} · ${r.tanggal}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:15px;color:var(--gold);">${'⭐'.repeat(r.rating)}</div>
          <div style="font-size:11px;color:var(--text-light);margin-top:2px;">${DESTINASI.find(d=>d.id===r.destId)?.name||'Indonesia'}</div>
        </div>
      </div>
      <h3 style="font-family:'Playfair Display',serif;font-size:16px;font-weight:700;margin-bottom:8px;color:var(--text-dark);">${r.judul}</h3>
      <p style="font-size:13px;color:var(--text-mid);line-height:1.75;">${r.isi}</p>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding-top:12px;border-top:1px solid #eef5f0;">
        <button onclick="likeReview(${r.id})" id="like-btn-${r.id}" style="background:none;border:1px solid #dde;border-radius:100px;padding:5px 14px;font-size:12px;cursor:pointer;color:var(--text-mid);font-family:'DM Sans',sans-serif;transition:all .2s;" onmouseover="this.style.borderColor='var(--green-main)';this.style.color='var(--green-main)'" onmouseout="this.style.borderColor='#dde';this.style.color='var(--text-mid)'">
          👍 <span id="like-count-${r.id}">${r.suka + (reviewLikes[r.id]||0)}</span> Suka
        </button>
        <span onclick="navigate('detail',${r.destId})" style="font-size:12px;color:var(--green-main);font-weight:600;cursor:pointer;border-bottom:1px solid var(--green-light);">Lihat Destinasi →</span>
      </div>
    </div>`).join('');
}

function renderRevList() {
  const grid = document.getElementById('rev-list');
  if (grid) { grid.innerHTML = getRevCards(); initReveal(); }
  const cnt = document.getElementById('rev-count');
  const list = getRevList();
  if (cnt) cnt.textContent = `Menampilkan ${list.length} ulasan`;
}

function likeReview(id) {
  if (reviewLikes[id]) return;
  reviewLikes[id] = 1;
  const cnt = document.getElementById('like-count-'+id);
  const btn = document.getElementById('like-btn-'+id);
  if (cnt) cnt.textContent = parseInt(cnt.textContent)+1;
  if (btn) { btn.style.background='var(--green-pale)'; btn.style.borderColor='var(--green-main)'; btn.style.color='var(--green-main)'; }
}

function scrollToForm() {
  document.getElementById('tulis-review')?.scrollIntoView({behavior:'smooth'});
}

function submitReview() {
  const name = document.getElementById('rf-name')?.value.trim();
  const asal = document.getElementById('rf-asal')?.value.trim();
  const destId = parseInt(document.getElementById('rf-dest')?.value);
  const judul = document.getElementById('rf-judul')?.value.trim();
  const isi = document.getElementById('rf-isi')?.value.trim();
  const msg = document.getElementById('form-msg');
  if (!name || !asal || !judul || !isi || pickedStar===0) {
    msg.style.display='block'; msg.style.background='#fdecea'; msg.style.color='#c0392b';
    msg.textContent='⚠️ Harap lengkapi semua field dan pilih rating bintang.';
    return;
  }
  const now = new Date();
  const tgl = `${now.getDate()} ${['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][now.getMonth()]} ${now.getFullYear()}`;
  const newRev = {
    id: Date.now(), destId, name, avatar:'🧑', asal, rating:pickedStar,
    tanggal:tgl, judul, isi, suka:0, verified:false
  };
  userReviews.unshift(newRev);
  msg.style.display='block'; msg.style.background='var(--green-pale)'; msg.style.color='var(--green-main)';
  msg.textContent='✓ Review kamu berhasil dikirim! Terima kasih sudah berbagi pengalaman.';
  resetForm();
  activeDestFilter='semua'; activeSortFilter='terbaru';
  const grid = document.getElementById('rev-list');
  if (grid) { grid.innerHTML = getRevCards(); initReveal(); }
}

function resetForm() {
  ['rf-name','rf-asal','rf-judul','rf-isi'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  pickedStar=0;
  document.querySelectorAll('#star-picker span').forEach(s=>{ s.style.filter='grayscale(1)'; s.style.transform='scale(1)'; });
}

// ════════════════════════
// AUTH
// ════════════════════════
function rAuth(){
  return`<div class="auth-wrap">
  <div class="auth-box">
    <div class="auth-logo" onclick="go('home')"><div class="auth-pip"></div>WisataNusantara</div>
    <div class="atabs"><button class="at ${aMode==='login'?'on':''}" onclick="swA('login')">Masuk</button><button class="at ${aMode==='register'?'on':''}" onclick="swA('register')">Daftar</button></div>
    <div class="aerr" id="aerr"></div>
    ${aMode==='login'?`
    <div class="af">
      <div class="afg"><label>Email</label><input type="email" id="le" placeholder="email@kamu.com"/></div>
      <div class="afg"><label>Password</label><input type="password" id="lp" placeholder="Password kamu..."/></div>
      <button class="ba" onclick="doLogin()">Masuk ke Akun →</button>
      <div class="adiv">atau lanjutkan dengan</div>
      <div class="asoc"><button class="asb">📘 Facebook</button><button class="asb">🌐 Google</button></div>
    </div>
    <p class="an">Belum punya akun? <span onclick="swA('register')">Daftar sekarang</span></p>
    <p class="an" style="margin-top:6px;"><span onclick="demoL()" style="color:var(--t4);">Coba akun demo →</span></p>`:`
    <div class="af">
      <div class="afg"><label>Nama Lengkap</label><input type="text" id="rn" placeholder="Nama lengkap kamu..."/></div>
      <div class="afg"><label>Email</label><input type="email" id="re" placeholder="email@kamu.com"/></div>
      <div class="afg"><label>Password</label><input type="password" id="rp" placeholder="Min. 6 karakter"/></div>
      <div class="afg"><label>Konfirmasi Password</label><input type="password" id="rp2" placeholder="Ulangi password..."/></div>
      <button class="ba" onclick="doReg()">Buat Akun Gratis →</button>
    </div>
    <p class="an">Sudah punya akun? <span onclick="swA('login')">Masuk di sini</span></p>`}
  </div></div>`;
}
function swA(m){aMode=m;render();}
function doLogin(){
  const e=document.getElementById('le').value.trim(),p=document.getElementById('lp').value;
  if(!e||!p) return shErr('Harap isi semua field.');
  const u=users.find(u=>u.email===e&&u.pass===p);
  if(!u) return shErr('Email atau password salah.');
  loginOK(u);
}
function doReg(){
  const n=document.getElementById('rn').value.trim(),e=document.getElementById('re').value.trim(),p=document.getElementById('rp').value,p2=document.getElementById('rp2').value;
  if(!n||!e||!p) return shErr('Harap isi semua field.');
  if(p.length<6) return shErr('Password minimal 6 karakter.');
  if(p!==p2) return shErr('Konfirmasi password tidak cocok.');
  if(users.find(u=>u.email===e)) return shErr('Email sudah terdaftar.');
  const u={id:Date.now(),name:n,email:e,pass:p,joined:new Date().toLocaleDateString('id-ID'),saved:[1,3,5]};
  users.push(u);localStorage.setItem('wn_u',JSON.stringify(users));loginOK(u);
}
function demoL(){let d=users.find(u=>u.email==='demo@wisata.id');if(!d){d={id:999,name:'Traveler Demo',email:'demo@wisata.id',pass:'demo123',joined:'1 Jan 2025',saved:[1,3,5,6,9]};users.push(d);localStorage.setItem('wn_u',JSON.stringify(users));}loginOK(d);}
function loginOK(u){me=u;localStorage.setItem('wn_s',JSON.stringify(u));showToast('Selamat datang, '+u.name.split(' ')[0]+'! 🎉');go('member');}
function doLogout(){me=null;localStorage.removeItem('wn_s');syncNav();showToast('Berhasil keluar. Sampai jumpa! 👋');go('home');}
function shErr(msg){const el=document.getElementById('aerr');if(el){el.textContent=msg;el.classList.add('show');}}

// ════════════════════════
// MEMBER
// ════════════════════════
function rMember(){
  if(!me){go('auth');return '';}
  const saved=DEST.filter(d=>me.saved&&me.saved.includes(d.id));
  return`
<div class="mb-hero">
  <div class="mb-inner">
    <div class="mb-av">👤</div>
    <div class="mb-h">Selamat Datang, ${me.name.split(' ')[0]}! 👋</div>
    <div class="mb-sub">Member sejak ${me.joined} · Jelajahi fitur eksklusif kamu</div>
  </div>
</div>
<div class="bc"><a onclick="go('home')">🏠 Beranda</a><sep>/</sep><span class="cur">Akun Saya</span></div>
<div class="mb-body">
  <div class="mb-stat reveal">
    <div class="mst"><div class="mst-n">${saved.length}</div><div class="mst-l">Destinasi Tersimpan</div></div>
    <div class="mst"><div class="mst-n">3</div><div class="mst-l">Rencana Dibuat</div></div>
    <div class="mst"><div class="mst-n">${DEST.length}</div><div class="mst-l">Destinasi Tersedia</div></div>
    <div class="mst"><div class="mst-n">★</div><div class="mst-l">Member Aktif</div></div>
  </div>
  <div class="mb-saved reveal">
    <div class="mbs-t">❤️ Destinasi Tersimpan</div>
    ${saved.length?`<div class="msg">${saved.map(d=>`<div class="msc" onclick="go('detail',${d.id})"><img src="${d.thumb}" alt="${d.name}" loading="lazy"/><div class="msc-b"><div class="msc-n">${d.name}</div><div class="msc-l">📍 ${d.loc} · ★ ${d.rating}</div></div></div>`).join('')}</div>`:'<p style="color:var(--t3);font-size:14px;">Belum ada. <span style="color:var(--accent);cursor:pointer;" onclick="go(\'destinasi\')">Jelajahi destinasi →</span></p>'}
  </div>
  <div class="mb-grid reveal">
    ${[['🗺️','Jelajahi Destinasi','Temukan 500+ destinasi wisata terbaik di seluruh Indonesia.','500+ Destinasi','destinasi'],
       ['📸','Galeri Eksklusif','Akses foto Indonesia terbaik resolusi tinggi sebagai inspirasi perjalanan.','HD Quality','galeri'],
       ['💡','Panduan Perjalanan','Tips eksklusif dari traveler berpengalaman & kalender wisata.','Eksklusif','tips'],
       ['🗓️','Buat Rencana','Rencanakan perjalanan dengan tool itinerary interaktif & estimasi budget.','Gratis','detail'],
       ['🌿','Wisata Hijau','Panduan wisata ramah lingkungan & tips mendukung komunitas lokal.','Go Green','tentang'],
       ['👥','Komunitas','Bergabung dengan ribuan traveler Indonesia, berbagi cerita & tips.','Segera Hadir',null]
    ].map(([ic,t,d,b,p])=>`<div class="mbc" onclick="${p?`go('${p}'${p==='detail'?',1':''})`:''}"><div class="mbc-ic">${ic}</div><div class="mbc-t">${t}</div><div class="mbc-d">${d}</div><span class="mbc-b">${b}</span></div>`).join('')}
  </div>
  <div class="mb-cta reveal">
    <div><h3>Mulai Petualangan Impianmu</h3><p>Jelajahi destinasi terbaik dan buat rencana perjalanan yang sempurna.</p></div>
    <div style="display:flex;gap:11px;flex-wrap:wrap;">
      <button class="hbp" onclick="go('destinasi')">Lihat Destinasi →</button>
      <button onclick="doLogout()" style="padding:13px 22px;border-radius:100px;border:1.5px solid rgba(255,255,255,.35);background:transparent;color:rgba(255,255,255,.8);cursor:pointer;font-family:var(--body);font-size:14px;font-weight:500;">Keluar</button>
    </div>
  </div>
</div>
${rFt()}`;
}

// ════════════════════════
// SHARED
// ════════════════════════
function rFt(){
  return`<footer>
    <div class="ft-wrap">
      <div class="ft-brand"><div class="ft-logo" onclick="go('home')"><div class="nlogo-pip"></div>WisataNusantara</div><p>Platform wisata terpercaya untuk menjelajahi keindahan Indonesia dari Sabang sampai Merauke.</p></div>
      <div class="ft-col"><h4>Halaman</h4><ul><li><a onclick="go('home')">Beranda</a></li><li><a onclick="go('tentang')">Tentang</a></li><li><a onclick="go('destinasi')">Destinasi</a></li><li><a onclick="go('galeri')">Galeri</a></li><li><a onclick="go('tips')">Tips</a></ul></div>
      <div class="ft-col"><h4>Destinasi</h4><ul><li><a onclick="go('destinasi','pantai')">Pantai & Laut</a></li><li><a onclick="go('destinasi','alam')">Alam & Gunung</a></li><li><a onclick="go('destinasi','budaya')">Budaya</a></li><li><a onclick="go('destinasi','petualangan')">Petualangan</a></li></ul></div>
      <div class="ft-col"><h4>Akun</h4><ul><li><a onclick="go(me?'member':'auth')">${me?'Akun Saya':'Masuk / Daftar'}</a></li><li><a onclick="go('tentang')">Kontak Kami</a></li><li><a>info@wisatanusantara.id</a></li><li><a>+62 812-3456-7890</a></li></ul></div>
    </div>
    <div class="ft-bot"><span>© 2026 WisataNusantara. Dibuat dengan ❤️ untuk Indonesia.</span><div class="socials"><div class="soc">📘</div><div class="soc">📸</div><div class="soc">🐦</div><div class="soc">▶️</div></div></div>
  </footer>`;
}
function rFtDark(){return`<footer style="border-top:1px solid rgba(255,255,255,.06);">${rFt().replace('<footer>','').replace('</footer>','')}</footer>`;}

// ════════════════════════
// UTILS
// ════════════════════════
function initReveal(){
  const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}}),{threshold:.07});
  document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));
}
function initStatsHome(){
  const bar=document.querySelector('.sstrip');if(!bar) return;
  const obs=new IntersectionObserver(es=>{if(es[0].isIntersecting){document.querySelectorAll('[data-t]').forEach(el=>{const t=parseInt(el.dataset.t);let c=0;const inc=Math.ceil(t/80);const tmr=setInterval(()=>{c=Math.min(c+inc,t);el.textContent=c.toLocaleString('id-ID');if(c>=t)clearInterval(tmr);},20);});obs.disconnect();}},{threshold:.5});
  obs.observe(bar);
}
function initStatsAbout(){
  const si=document.querySelector('.sa-g');if(!si) return;
  const obs=new IntersectionObserver(es=>{if(es[0].isIntersecting){document.querySelectorAll('[data-t]').forEach(el=>{const t=parseInt(el.dataset.t);let c=0;const inc=Math.ceil(t/60);const tmr=setInterval(()=>{c=Math.min(c+inc,t);el.textContent=c.toLocaleString('id-ID')+'+';if(c>=t)clearInterval(tmr);},20);});obs.disconnect();}},{threshold:.5});
  obs.observe(si);
}
function showToast(msg,bg){
  const t=document.getElementById('toast');
  document.getElementById('t-msg').textContent=msg;
  t.style.background=bg||'var(--forest)';
  t.classList.add('vis');
  setTimeout(()=>t.classList.remove('vis'),3200);
}
function openLBSim(i){const list=gkat==='semua'?GAL:GAL.filter(g=>g.kat===gkat);lbList=list;lbIdx=i;updLB();document.getElementById('lb').classList.add('open');document.body.style.overflow='hidden';}
function openLBArr(i,imgs,nm,loc){lbList=imgs.map(img=>({img,name:nm,loc}));lbIdx=i;updLB();document.getElementById('lb').classList.add('open');document.body.style.overflow='hidden';}
function updLB(){const g=lbList[lbIdx];document.getElementById('lb-img').src=g.img;document.getElementById('lb-n').textContent=g.name;document.getElementById('lb-l').textContent='📍 '+g.loc;}
function closeLB(){document.getElementById('lb').classList.remove('open');document.body.style.overflow='';}
function lbN(d){lbIdx=(lbIdx+d+lbList.length)%lbList.length;updLB();}
document.addEventListener('keydown',e=>{if(!document.getElementById('lb').classList.contains('open')) return;if(e.key==='ArrowLeft')lbN(-1);if(e.key==='ArrowRight')lbN(1);if(e.key==='Escape')closeLB();});
document.getElementById('lb').addEventListener('click',e=>{if(e.target===document.getElementById('lb'))closeLB();});
function toggleMob(){document.getElementById('mobm').classList.toggle('open');}
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('nav');
  if(pg==='home'&&window.scrollY<60){nav.classList.add('clear');nav.classList.remove('glass');}
  else{nav.classList.remove('clear');nav.classList.add('glass');}
  nav.classList.toggle('slim',window.scrollY>60);
  document.getElementById('btt').classList.toggle('vis',window.scrollY>380);
});
go('home');