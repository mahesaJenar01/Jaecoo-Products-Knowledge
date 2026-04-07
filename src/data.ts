export type Section = {
  id: string;
  title: string;
  content: string;
};

export type CarData = {
  id: string;
  name: string;
  tagline: string;
  sections: Section[];
};

export const carsData: Record<string, CarData> = {
  J5: {
    id: 'J5',
    name: 'Jaecoo J5',
    tagline: 'Affordable Premium EV SUV',
    sections: [
      {
        id: 'j5-1',
        title: '1. OVERVIEW PRODUK',
        content: `Jaecoo J5 adalah SUV listrik (BEV) segmen B (subcompact crossover) yang dikembangkan oleh Chery melalui brand Jaecoo.

**Mobil ini diposisikan sebagai:**
- Entry-level SUV listrik (harga agresif)
- Tech-oriented SUV (fitur melimpah)
- Kompetitor EV terjangkau seperti BYD, Wuling, dll

**Highlight positioning:**
- "Affordable premium EV SUV"
- Value for money tinggi (fitur vs harga)
- Target: first-time EV buyer & urban family`,
      },
      {
        id: 'j5-2',
        title: '2. DIMENSI & PLATFORM',
        content: `**Platform:**
T1X Platform (shared dengan Omoda & Tiggo series)

**Dimensi utama:**
- Panjang: 4.380 mm
- Lebar: 1.860 mm
- Tinggi: 1.650 mm
- Wheelbase: 2.620 mm

**Implikasi:**
- Lebih besar dari typical city EV → kabin lega
- Stabilitas lebih baik (wheelbase panjang)
- Cocok untuk keluarga kecil`,
      },
      {
        id: 'j5-3',
        title: '3. POWERTRAIN & PERFORMA',
        content: `**Versi EV (yang dijual di Indonesia)**
- Motor: Permanent Magnet Synchronous
- Tenaga: ±207 hp (155 kW)
- Torsi: 288 Nm
- 0–100 km/jam: ±7,3 detik
- Drivetrain: FWD

**Baterai & Range**
- Kapasitas: 60.9 kWh (LFP battery)
- Range: ±461 km (klaim WLTP/CLTC mix)
- DC Fast Charging: 30–80% ±28 menit

**Insight teknis:**
- LFP battery → lebih aman & tahan lama
- Range cukup untuk daily + intercity
- Performa tergolong cepat untuk harga segini`,
      },
      {
        id: 'j5-4',
        title: '4. VARIAN & HARGA (INDONESIA)',
        content: `- **Standard:** ± Rp249,9 juta
- **Premium:** ± Rp299,9 juta

**Strategi harga:**
- Disruptive pricing (murah vs fitur)
- Salah satu EV SUV termurah dengan spek tinggi`,
      },
      {
        id: 'j5-5',
        title: '5. EKSTERIOR & DESAIN',
        content: `**Karakter desain:**
- Boxy modern SUV (semi rugged look)
- DNA mirip Jaecoo J7 (lebih besar & premium)

**Highlight:**
- Panoramic glass roof besar (±1.45 m²)
- LED lighting full
- Velg besar (SUV stance kuat)

**Brand identity:**
- "Urban off-road look" (meski FWD)`,
      },
      {
        id: 'j5-6',
        title: '6. INTERIOR & KENYAMANAN',
        content: `**Kabin**
- 5-seater layout

**Bagasi:**
- 480L (normal)
- 1180L (kursi dilipat)

**Fitur kenyamanan:**
- Ventilated seats
- Dual wireless charger
- Ambient lighting
- AC climate control
- Panoramic roof

**Unique selling point:**
"Pet-friendly cabin":
- Anti-bacterial system
- Air filter untuk rambut hewan
- Temperature control pintar`,
      },
      {
        id: 'j5-7',
        title: '7. TEKNOLOGI & INFOTAINMENT',
        content: `- Head unit besar (±13 inci class)
- Digital instrument cluster
- Wireless charging
- Smartphone integration

**UX approach:**
- Minimalis + digital-heavy (mirip Tesla-style lite)`,
      },
      {
        id: 'j5-8',
        title: '8. SAFETY & ADAS',
        content: `**Varian Premium:**
±17 fitur ADAS

**Contoh:**
- Adaptive Cruise Control
- Lane Keeping Assist
- Autonomous Emergency Braking
- Blind Spot Monitoring

**Struktur:**
- Platform modern → safety cukup kompetitif`,
      },
      {
        id: 'j5-9',
        title: '9. CHASSIS & HANDLING',
        content: `- Suspensi depan: McPherson
- Suspensi belakang: Multi-link

**Implikasi:**
- Handling lebih stabil dibanding torsion beam
- Comfort cukup baik untuk SUV entry EV`,
      },
      {
        id: 'j5-10',
        title: '10. KELEBIHAN UTAMA (KEY SELLING POINTS)',
        content: `1. **Value for Money ekstrem:** Harga vs spek sangat agresif. Fitur biasanya ada di mobil 300–400 juta+
2. **Performa EV solid:** 200+ hp di harga entry EV. Akselerasi cepat
3. **Range usable:** 400+ km → cukup realistis daily + luar kota
4. **Fitur melimpah:** ADAS lengkap, Ventilated seat, Panoramic roof
5. **Desain menarik:** SUV look premium, tidak "murah"`,
      },
      {
        id: 'j5-11',
        title: '11. KEKURANGAN & RISIKO',
        content: `1. **Brand awareness & trust:** Jaecoo masih baru di Indonesia
2. **After-sales & jaringan:** Bergantung ekosistem Chery. Belum sekuat brand Jepang
3. **Resale value:** EV + brand baru → belum terbukti
4. **Long-term durability:** Masih early stage (belum banyak data penggunaan jangka panjang)
5. **Minor ergonomi:** Beberapa review menyebut kursi belakang agak tegak, material tidak se-premium tampilan`,
      },
      {
        id: 'j5-12',
        title: '12. TARGET MARKET',
        content: `- First EV buyer (entry level)
- Young family (urban)
- Tech enthusiast budget terbatas
- User upgrade dari LCGC / ICE lama`,
      },
      {
        id: 'j5-13',
        title: '13. POSITIONING VS KOMPETITOR',
        content: `**Dibanding kompetitor:**
- Lebih murah dari banyak EV SUV
- Fitur lebih lengkap dari city EV kecil
- Lebih "SUV feel" dibanding hatchback EV

**Strategi utama:**
👉 "Spec over price" (menang di fitur & performa)`,
      },
      {
        id: 'j5-14',
        title: '14. FAKTA MENARIK',
        content: `- Debut global pertama di Indonesia (IIMS 2025)
- Sudah dirakit lokal (Bekasi/Bogor)
- Booking sempat tembus ribuan unit awal`,
      },
      {
        id: 'j5-15',
        title: '15. KESIMPULAN',
        content: `Jaecoo J5 adalah SUV listrik entry-level dengan value paling agresif.

**Cocok untuk pengguna yang ingin:**
- Upgrade ke EV
- Fitur lengkap tanpa mahal

**Tapi tetap perlu pertimbangkan:**
- Brand maturity
- After-sales jangka panjang`,
      },
    ],
  },
  J7: {
    id: 'J7',
    name: 'Jaecoo J7',
    tagline: 'Urban Off-Road SUV',
    sections: [
      {
        id: 'j7-1',
        title: '1. OVERVIEW PRODUK',
        content: `Jaecoo J7 adalah SUV segmen C (compact SUV) yang menjadi model pertama brand Jaecoo secara global dan di Indonesia.

**Konsep utama:**
- "Urban off-road SUV"
- Perpaduan premium + rugged
- Fokus ke teknologi hybrid & AWD capability

**Positioning:**
- Di atas J5 (lebih besar & lebih mahal)
- Lawan: SUV Jepang/Korea (CR-V, CX-5, dll)
- Tapi main di value & fitur tinggi`,
      },
      {
        id: 'j7-2',
        title: '2. PLATFORM & DIMENSI',
        content: `**Platform:**
T1X Platform (shared dengan Tiggo & Omoda)

**Dimensi utama:**
- Panjang: ±4.45–4.50 meter
- Lebar: 1.865 mm
- Tinggi: 1.670 mm
- Wheelbase: 2.650 mm

**Implikasi:**
- Lebih besar dari J5 → kabin lebih lega
- Masuk kategori SUV keluarga 5-seater serius
- Stabil untuk highway & touring`,
      },
      {
        id: 'j7-3',
        title: '3. POWERTRAIN (PALING PENTING)',
        content: `**A. Mesin Bensin (Indonesia)**
- 1.6L Turbo
- Tenaga: 183 hp
- Torsi: 275 Nm
- Transmisi: 7-speed DCT
- Drivetrain: AWD

**B. Plug-in Hybrid (Global / SHS)**
- 1.5L Turbo + motor listrik
- Sistem: Super Hybrid System (SHS)
- Battery: ±18.3 kWh
- EV-only range: ±88 km (WLTP)

**Insight:**
- SHS = kombinasi performa + efisiensi
- Bisa jalan EV + hybrid + engine
- Range total bisa sangat jauh (1000 km+ klaim)`,
      },
      {
        id: 'j7-4',
        title: '4. DRIVETRAIN & OFF-ROAD DNA',
        content: `**Ciri khas J7:**
- AWD (bukan sekadar FWD SUV)
- Ground clearance: ±200 mm
- Wading depth: ±600 mm

**Makna:**
Bisa semi off-road:
- tanah
- jalan rusak
- banjir ringan

**Brand positioning:** 👉 Lebih "adventure-ready" dibanding J5`,
      },
      {
        id: 'j7-5',
        title: '5. PERFORMA & KARAKTER BERKENDARA',
        content: `**Karakter utama:**
- Torsi besar → enak nanjak & overtaking
- AWD → lebih stabil di jalan licin

**Suspensi:**
- Depan: McPherson
- Belakang: Multi-link

**Feel driving:**
- Lebih berat & solid dibanding EV ringan seperti J5
- Cocok untuk long drive, touring, keluarga`,
      },
      {
        id: 'j7-6',
        title: '6. HARGA & VARIAN (INDONESIA)',
        content: `- ± Rp549,9 juta (AWD)

**Strategi:**
- Harga "tengah" tapi fitur "atas"
- Menyerang SUV Jepang yang lebih mahal`,
      },
      {
        id: 'j7-7',
        title: '7. EKSTERIOR & DESAIN',
        content: `**DNA desain:**
- Boxy premium SUV
- Mirip Land Rover style (inspirasi global trend)

**Highlight:**
- LED full
- Velg besar (19 inci)
- Siluet "off-road luxury"

**Persepsi:** 👉 Mobil terlihat mahal (padahal harga relatif kompetitif)`,
      },
      {
        id: 'j7-8',
        title: '8. INTERIOR & KABIN',
        content: `**Layout**
- 5-seater
- Dashboard minimalis modern

**Fitur utama:**
- Ventilated seats
- Head-Up Display
- Wireless charging
- Dual-zone climate control

**Catatan real user:**
"Fitur sangat lengkap dan terasa premium untuk harga"`,
      },
      {
        id: 'j7-9',
        title: '9. INFOTAINMENT & TEKNOLOGI',
        content: `- Layar besar ±14–15 inch
- Apple CarPlay & Android Auto
- Voice command ("Hello Jaecoo")
- Kamera 360° / bahkan 540° view

**UX:**
- Digital-heavy (mirip mobil China modern)
- Fokus ke convenience & smart features`,
      },
      {
        id: 'j7-10',
        title: '10. SAFETY & ADAS',
        content: `**Fitur:**
- Adaptive Cruise Control
- Lane Keep Assist
- Blind Spot Monitoring
- Rear Cross Traffic Alert
- 360 Camera
- Multiple airbags

**Karakter:**
- ADAS cukup lengkap di kelasnya
- Target: semi-autonomous driving feel`,
      },
      {
        id: 'j7-11',
        title: '11. KELEBIHAN UTAMA (KEY SELLING POINTS)',
        content: `1. **AWD + harga relatif terjangkau:** Jarang SUV AWD di harga segini
2. **Fitur "over spec":** Ventilated seat, HUD, ADAS lengkap
3. **Desain premium & macho:** Kelihatan seperti SUV mahal
4. **Hybrid technology (SHS):** Efisien & Future-ready
5. **Capability lebih tinggi dari J5:** 👉 Cocok untuk yang butuh lebih dari sekadar city car`,
      },
      {
        id: 'j7-12',
        title: '12. KEKURANGAN & RISIKO',
        content: `1. **Brand masih baru:** Trust belum sekuat Jepang
2. **DCT gearbox concern:** Beberapa user luar mengeluhkan shifting inconsistency & durability (belum terbukti jangka panjang)
3. **Resale value belum jelas**
4. **Bagasi hybrid agak kompromi:** Karena baterai (user feedback)
5. **After-sales network:** Masih berkembang di Indonesia`,
      },
      {
        id: 'j7-13',
        title: '13. TARGET MARKET',
        content: `- Keluarga muda kelas menengah
- Pengguna SUV Jepang yang mau upgrade fitur
- User yang suka touring, road trip, semi adventure`,
      },
      {
        id: 'j7-14',
        title: '14. J5 vs J7 (SINGKAT)',
        content: `| Aspek | J5 | J7 |
| :--- | :--- | :--- |
| **Segment** | B-SUV | C-SUV |
| **Powertrain** | EV | ICE + Hybrid |
| **Harga** | Lebih murah | Lebih mahal |
| **Use case** | Kota | Kota + touring |
| **Karakter** | Practical | Premium + adventure |

👉 **Intinya:**
- J5 = smart city EV
- J7 = all-round SUV`,
      },
      {
        id: 'j7-15',
        title: '15. KESIMPULAN',
        content: `Jaecoo J7 adalah SUV yang fokus ke "premium + capability + teknologi".

**Sangat menarik untuk:**
- value seeker
- tech enthusiast
- SUV lover non-mainstream

**Namun perlu dipertimbangkan:**
- reliability jangka panjang
- brand maturity`,
      },
    ],
  },
  J8: {
    id: 'J8',
    name: 'Jaecoo J8',
    tagline: 'Luxury Off-Road SUV Flagship',
    sections: [
      {
        id: 'j8-1',
        title: '1. OVERVIEW PRODUK',
        content: `Jaecoo J8 adalah SUV mid-size premium (segmen D/E SUV) yang menjadi flagship model dari Jaecoo.

**Konsep utama:**
"Luxury off-road SUV"
Kombinasi:
- kemewahan (luxury SUV)
- kapabilitas off-road
- teknologi hybrid canggih

**Positioning:**
- Di atas J7 (lebih besar, lebih mahal, lebih premium)
- Lawan: Toyota Fortuner / Pajero Sport (secara size & rugged), Hyundai Palisade / Mazda CX-9 (secara comfort)

👉 **Intinya:** SUV keluarga besar + rasa luxury + capability`,
      },
      {
        id: 'j8-2',
        title: '2. DIMENSI & PLATFORM',
        content: `**Platform:**
T1X Platform (shared dengan Tiggo 9)

**Dimensi:**
- Panjang: 4.820 mm
- Lebar: 1.930 mm
- Tinggi: 1.710 mm
- Wheelbase: 2.820 mm

**Implikasi:**
- Kategori SUV besar (7-seater)
- Kabin sangat lega (baris 3 usable)
- Stabil untuk highway & long distance`,
      },
      {
        id: 'j8-3',
        title: '3. POWERTRAIN (CORE VALUE)',
        content: `**A. Mesin Bensin**
- 2.0L Turbo
- Tenaga: ±245 hp
- Torsi: 385 Nm
- Transmisi: 8-speed otomatis
- Drivetrain: AWD

**B. Plug-in Hybrid (J8 SHS / ARDIS)**
- Kombinasi engine + motor listrik
- Total tenaga: hingga ±530 hp
- Torsi: ±650 Nm
- Baterai: ±34.4 kWh
- EV-only: ±180 km
- Total range: hingga 1.400 km

**Insight penting:**
Ini SUV dengan tenaga super besar (500 hp class). Bisa EV mode (irit), Hybrid mode (efisien), Full performance (powerful).
👉 Salah satu SUV paling "overpowered" di kelas harga menengah`,
      },
      {
        id: 'j8-4',
        title: '4. DRIVETRAIN & OFF-ROAD SYSTEM',
        content: `**Teknologi utama:**
AWD + ARDIS (All Road Drive Intelligent System)

**Fitur:**
- Torque vectoring (distribusi tenaga pintar)
- Multi terrain mode: Snow, Mud, Sand, Rock

**Kemampuan:**
- Wading depth: ±600 mm
- Climbing ability: hingga 40%

👉 Ini bukan sekadar SUV gaya — benar-benar bisa off-road`,
      },
      {
        id: 'j8-5',
        title: '5. CHASSIS & HANDLING',
        content: `- Suspensi depan: MacPherson
- Suspensi belakang: Multi-link

**Advanced system:**
CDC (Continuous Damping Control) suspension

**Implikasi:**
Adaptive suspension → nyaman + stabil. Bisa empuk di jalan kota, rigid di off-road.`,
      },
      {
        id: 'j8-6',
        title: '6. EKSTERIOR & DESAIN',
        content: `**Karakter:**
- Boxy premium SUV (mirip Range Rover style)
- Aura: gagah, mahal, commanding

**Highlight:**
- Velg hingga 21 inci
- LED full
- Grille besar khas premium SUV

**Designer influence:**
Dirancang oleh desainer eks Jaguar/Land Rover

👉 **Visual = "luxury off-road"**`,
      },
      {
        id: 'j8-7',
        title: '7. INTERIOR (SALAH SATU TERKUAT)',
        content: `**Layout**
- 6-seater (captain seat) / 7-seater

**Fitur premium:**
- Nappa leather
- Kursi: ventilated, heated, massage (5 mode)
- Panoramic sunroof
- Ambient lighting

**Teknologi:**
- Dual layar 12.3 inci
- Premium audio (Sony)

**Bagasi:**
- ±738 liter

👉 Level kenyamanan mendekati SUV luxury Eropa (secara fitur)`,
      },
      {
        id: 'j8-8',
        title: '8. TEKNOLOGI & INFOTAINMENT',
        content: `- Apple CarPlay & Android Auto
- Voice control
- 360 camera
- Fully digital cockpit

**UX:**
- Modern & tech-heavy
- Mirip mobil China premium lain (high feature density)`,
      },
      {
        id: 'j8-9',
        title: '9. SAFETY & ADAS',
        content: `**Fitur:**
- Adaptive Cruise Control
- Autonomous Emergency Braking
- Lane Keep Assist
- Blind Spot Monitoring
- Kamera 360°

👉 ADAS sudah level lengkap (semi autonomous feel)`,
      },
      {
        id: 'j8-10',
        title: '10. HARGA & POSITIONING',
        content: `**Harga estimasi:** > Rp500 juta

**Strategi:**
- Harga mid
- Fitur & power = high-end

👉 "Luxury SUV rasa murah"`,
      },
      {
        id: 'j8-11',
        title: '11. KELEBIHAN UTAMA (KEY SELLING POINTS)',
        content: `1. **Performa brutal:** 500+ hp (hybrid), Torsi besar
2. **Luxury feature lengkap:** Massage seat, Nappa leather, Premium audio
3. **Off-road capability real:** AWD + ARDIS, Terrain modes
4. **Value for money ekstrem:** Fitur setara mobil >1 M
5. **Kabin super nyaman:** Cocok long trip keluarga`,
      },
      {
        id: 'j8-12',
        title: '12. KEKURANGAN & RISIKO',
        content: `1. **Brand trust:** Masih baru → belum terbukti jangka panjang
2. **Kompleksitas teknologi:** Hybrid + AWD + suspension canggih → potensi maintenance mahal
3. **Resale value:** Belum jelas (typical mobil China)
4. **Driving feel:** Beberapa user bilang lebih fokus comfort daripada sporty
5. **Overkill untuk sebagian orang:** Tenaga terlalu besar untuk daily use`,
      },
      {
        id: 'j8-13',
        title: '13. TARGET MARKET',
        content: `- Keluarga mapan (mid–upper class)
- Eksekutif muda
- SUV enthusiast yang mau beda, suka fitur, suka performa tinggi`,
      },
      {
        id: 'j8-14',
        title: '14. J5 vs J7 vs J8 (RINGKAS)',
        content: `| Aspek | J5 | J7 | J8 |
| :--- | :--- | :--- | :--- |
| **Segment** | B-SUV | C-SUV | D/E-SUV |
| **Power** | EV 200 hp | 180 hp / hybrid | 245–530 hp |
| **Seat** | 5 | 5 | 6–7 |
| **Fokus** | City EV | All-round SUV | Luxury + power |
| **Harga** | 200–300 jt | 500 jt | 500+ jt |

👉 **Evolusi jelas:**
- J5 = entry EV
- J7 = balance
- J8 = flagship luxury`,
      },
      {
        id: 'j8-15',
        title: '15. KESIMPULAN',
        content: `Jaecoo J8 adalah SUV flagship dengan performa ekstrem, fitur luxury, dan capability off-road.

👉 **Cocok untuk:** orang yang ingin "Fortuner + Alphard + EV tech dalam satu mobil"

👉 **Tapi harus siap:** brand baru, long-term belum terbukti`,
      },
    ],
  },
};
