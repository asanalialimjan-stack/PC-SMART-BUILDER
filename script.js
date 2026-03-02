
// ============================================
// PC BUILDER SIMULATOR - COMPONENT DATABASE
// ============================================

// Component data structure with name, price, and performance score
const components = {
    // GPUs - NVIDIA RTX Series
 gpu: [

{ name:"RTX 2060", price:349, performance:45, brand:"NVIDIA", vramGB:6, memoryType:"GDDR6", boostMHz:1680, series:"RTX 20", minPsuW:500, powerW:160 },
{ name:"RTX 2060 Super", price:399, performance:50, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1650, series:"RTX 20", minPsuW:550, powerW:175 },
{ name:"RTX 2070", price:499, performance:55, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1710, series:"RTX 20", minPsuW:550, powerW:175 },
{ name:"RTX 2070 Super", price:499, performance:60, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1770, series:"RTX 20", minPsuW:650, powerW:215 },
{ name:"RTX 2080", price:699, performance:65, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1710, series:"RTX 20", minPsuW:650, powerW:215 },
{ name:"RTX 2080 Super", price:699, performance:70, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1815, series:"RTX 20", minPsuW:750, powerW:250 },
{ name:"RTX 2080 Ti", price:999, performance:80, brand:"NVIDIA", vramGB:11, memoryType:"GDDR6", boostMHz:1545, series:"RTX 20", minPsuW:750, powerW:260 },

{ name:"RTX 3050", price:249, performance:40, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1777, series:"RTX 30", minPsuW:450, powerW:130 },
{ name:"RTX 3060", price:329, performance:55, brand:"NVIDIA", vramGB:12, memoryType:"GDDR6", boostMHz:1777, series:"RTX 30", minPsuW:550, powerW:170 },
{ name:"RTX 3060 Ti", price:399, performance:65, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1665, series:"RTX 30", minPsuW:600, powerW:200 },
{ name:"RTX 3070", price:499, performance:75, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:1725, series:"RTX 30", minPsuW:650, powerW:220 },
{ name:"RTX 3070 Ti", price:599, performance:80, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6X", boostMHz:1770, series:"RTX 30", minPsuW:750, powerW:290 },
{ name:"RTX 3080", price:699, performance:90, brand:"NVIDIA", vramGB:10, memoryType:"GDDR6X", boostMHz:1710, series:"RTX 30", minPsuW:750, powerW:320 },
{ name:"RTX 3080 Ti", price:1199, performance:95, brand:"NVIDIA", vramGB:12, memoryType:"GDDR6X", boostMHz:1665, series:"RTX 30", minPsuW:850, powerW:350 },
{ name:"RTX 3090", price:1499, performance:100, brand:"NVIDIA", vramGB:24, memoryType:"GDDR6X", boostMHz:1695, series:"RTX 30", minPsuW:850, powerW:350 },
{ name:"RTX 3090 Ti", price:1999, performance:105, brand:"NVIDIA", vramGB:24, memoryType:"GDDR6X", boostMHz:1860, series:"RTX 30", minPsuW:1000, powerW:450 },

{ name:"RTX 4060", price:299, performance:65, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:2460, series:"RTX 40", minPsuW:550, powerW:115 },
{ name:"RTX 4060 Ti", price:399, performance:75, brand:"NVIDIA", vramGB:8, memoryType:"GDDR6", boostMHz:2535, series:"RTX 40", minPsuW:600, powerW:160 },
{ name:"RTX 4070", price:599, performance:85, brand:"NVIDIA", vramGB:12, memoryType:"GDDR6X", boostMHz:2475, series:"RTX 40", minPsuW:650, powerW:200 },
{ name:"RTX 4070 Super", price:599, performance:90, brand:"NVIDIA", vramGB:12, memoryType:"GDDR6X", boostMHz:2475, series:"RTX 40", minPsuW:700, powerW:220 },
{ name:"RTX 4070 Ti", price:799, performance:95, brand:"NVIDIA", vramGB:12, memoryType:"GDDR6X", boostMHz:2610, series:"RTX 40", minPsuW:750, powerW:285 },
{ name:"RTX 4070 Ti Super", price:799, performance:98, brand:"NVIDIA", vramGB:16, memoryType:"GDDR6X", boostMHz:2610, series:"RTX 40", minPsuW:750, powerW:285 },
{ name:"RTX 4080", price:1199, performance:110, brand:"NVIDIA", vramGB:16, memoryType:"GDDR6X", boostMHz:2505, series:"RTX 40", minPsuW:850, powerW:320 },
{ name:"RTX 4080 Super", price:999, performance:105, brand:"NVIDIA", vramGB:16, memoryType:"GDDR6X", boostMHz:2550, series:"RTX 40", minPsuW:850, powerW:320 },
{ name:"RTX 4090", price:1599, performance:120, brand:"NVIDIA", vramGB:24, memoryType:"GDDR6X", boostMHz:2520, series:"RTX 40", minPsuW:1000, powerW:450 },

{ name:"RTX 5050", price:299, performance:60, brand:"NVIDIA", vramGB:8, memoryType:"GDDR7", boostMHz:2400, series:"RTX 50", minPsuW:550, powerW:150 },
{ name:"RTX 5060", price:380, performance:75, brand:"NVIDIA", vramGB:8, memoryType:"GDDR7", boostMHz:2500, series:"RTX 50", minPsuW:650, powerW:180 },
{ name:"RTX 5060 Ti", price:429, performance:82, brand:"NVIDIA", vramGB:16, memoryType:"GDDR7", boostMHz:2572, series:"RTX 50", minPsuW:650, powerW:200 },
{ name:"RTX 5070", price:549, performance:90, brand:"NVIDIA", vramGB:12, memoryType:"GDDR7", boostMHz:2557, series:"RTX 50", minPsuW:750, powerW:250 },
{ name:"RTX 5070 Ti", price:749, performance:100, brand:"NVIDIA", vramGB:16, memoryType:"GDDR7", boostMHz:2610, series:"RTX 50", minPsuW:750, powerW:285 },
{ name:"RTX 5080", price:999, performance:115, brand:"NVIDIA", vramGB:16, memoryType:"GDDR7", boostMHz:2600, series:"RTX 50", minPsuW:850, powerW:350 },
{ name:"RTX 5090", price:1999, performance:130, brand:"NVIDIA", vramGB:24, memoryType:"GDDR7", boostMHz:2700, series:"RTX 50", minPsuW:1000, powerW:450 }

],

        // CPUs - Intel
cpu: [

    { name:"Intel i5-10400", price:182, performance:120, brand:"Intel", cores:6, threads:12, baseClockGHz:2.9, boostClockGHz:4.3, socket:"LGA1200", generation:"10th Gen", powerW:65 },
    { name:"Intel i7-10700K", price:374, performance:160, brand:"Intel", cores:8, threads:16, baseClockGHz:3.8, boostClockGHz:5.1, socket:"LGA1200", generation:"10th Gen", powerW:125 },
    { name:"Intel i9-10900K", price:488, performance:200, brand:"Intel", cores:10, threads:20, baseClockGHz:3.7, boostClockGHz:5.3, socket:"LGA1200", generation:"10th Gen", powerW:125 },

    { name:"Intel i5-11400", price:182, performance:130, brand:"Intel", cores:6, threads:12, baseClockGHz:2.6, boostClockGHz:4.4, socket:"LGA1200", generation:"11th Gen", powerW:65 },
    { name:"Intel i7-11700K", price:399, performance:170, brand:"Intel", cores:8, threads:16, baseClockGHz:3.6, boostClockGHz:5.0, socket:"LGA1200", generation:"11th Gen", powerW:125 },
    { name:"Intel i9-11900K", price:539, performance:210, brand:"Intel", cores:8, threads:16, baseClockGHz:3.5, boostClockGHz:5.3, socket:"LGA1200", generation:"11th Gen", powerW:125 },

    { name:"Intel i5-12600K", price:289, performance:180, brand:"Intel", cores:10, threads:16, baseClockGHz:3.7, boostClockGHz:4.9, socket:"LGA1700", generation:"12th Gen", powerW:125 },
    { name:"Intel i7-12700K", price:409, performance:230, brand:"Intel", cores:12, threads:20, baseClockGHz:3.6, boostClockGHz:5.0, socket:"LGA1700", generation:"12th Gen", powerW:125 },
    { name:"Intel i9-12900K", price:589, performance:270, brand:"Intel", cores:16, threads:24, baseClockGHz:3.2, boostClockGHz:5.2, socket:"LGA1700", generation:"12th Gen", powerW:125 },

    { name:"Intel i5-13600K", price:319, performance:200, brand:"Intel", cores:14, threads:20, baseClockGHz:3.5, boostClockGHz:5.1, socket:"LGA1700", generation:"13th Gen", powerW:125 },
    { name:"Intel i7-13700K", price:409, performance:260, brand:"Intel", cores:16, threads:24, baseClockGHz:3.4, boostClockGHz:5.4, socket:"LGA1700", generation:"13th Gen", powerW:125 },
    { name:"Intel i9-13900K", price:589, performance:300, brand:"Intel", cores:24, threads:32, baseClockGHz:3.0, boostClockGHz:5.8, socket:"LGA1700", generation:"13th Gen", powerW:125 },

    { name:"Intel i5-14600K", price:319, performance:220, brand:"Intel", cores:14, threads:20, baseClockGHz:3.5, boostClockGHz:5.3, socket:"LGA1700", generation:"14th Gen", powerW:125 },
    { name:"Intel i7-14700K", price:409, performance:290, brand:"Intel", cores:20, threads:28, baseClockGHz:3.4, boostClockGHz:5.6, socket:"LGA1700", generation:"14th Gen", powerW:125 },
    { name:"Intel i9-14900K", price:589, performance:330, brand:"Intel", cores:24, threads:32, baseClockGHz:3.2, boostClockGHz:6.0, socket:"LGA1700", generation:"14th Gen", powerW:125 },

    { name:"Ryzen 5 3600", price:199, performance:110, brand:"AMD", cores:6, threads:12, baseClockGHz:3.6, boostClockGHz:4.2, socket:"AM4", generation:"Zen 2", powerW:65 },
    { name:"Ryzen 7 3700X", price:329, performance:150, brand:"AMD", cores:8, threads:16, baseClockGHz:3.6, boostClockGHz:4.4, socket:"AM4", generation:"Zen 2", powerW:65 },
    { name:"Ryzen 9 3900X", price:499, performance:190, brand:"AMD", cores:12, threads:24, baseClockGHz:3.8, boostClockGHz:4.6, socket:"AM4", generation:"Zen 2", powerW:105 },

    { name:"Ryzen 5 5600X", price:299, performance:140, brand:"AMD", cores:6, threads:12, baseClockGHz:3.7, boostClockGHz:4.6, socket:"AM4", generation:"Zen 3", powerW:65 },
    { name:"Ryzen 7 5800X", price:449, performance:190, brand:"AMD", cores:8, threads:16, baseClockGHz:3.8, boostClockGHz:4.7, socket:"AM4", generation:"Zen 3", powerW:105 },
    { name:"Ryzen 9 5950X", price:799, performance:240, brand:"AMD", cores:16, threads:32, baseClockGHz:3.4, boostClockGHz:4.9, socket:"AM4", generation:"Zen 3", powerW:105 },

    { name:"Ryzen 5 7600X", price:299, performance:180, brand:"AMD", cores:6, threads:12, baseClockGHz:4.7, boostClockGHz:5.3, socket:"AM5", generation:"Zen 4", powerW:105 },
    { name:"Ryzen 7 7700X", price:399, performance:230, brand:"AMD", cores:8, threads:16, baseClockGHz:4.5, boostClockGHz:5.4, socket:"AM5", generation:"Zen 4", powerW:105 },
    { name:"Ryzen 9 7900X", price:549, performance:280, brand:"AMD", cores:12, threads:24, baseClockGHz:4.7, boostClockGHz:5.6, socket:"AM5", generation:"Zen 4", powerW:170 },

    { name:"Ryzen 5 8600X", price:279, performance:200, brand:"AMD", cores:6, threads:12, baseClockGHz:4.8, boostClockGHz:5.4, socket:"AM5", generation:"Zen 5", powerW:105 },
    { name:"Ryzen 7 8700X", price:399, performance:250, brand:"AMD", cores:8, threads:16, baseClockGHz:4.6, boostClockGHz:5.5, socket:"AM5", generation:"Zen 5", powerW:105 },
    { name:"Ryzen 9 8900X", price:549, performance:310, brand:"AMD", cores:12, threads:24, baseClockGHz:4.7, boostClockGHz:5.7, socket:"AM5", generation:"Zen 5", powerW:170 },

    { name:"Ryzen 5 5500", price:159, performance:120, brand:"AMD", cores:6, threads:12, baseClockGHz:3.6, boostClockGHz:4.2, socket:"AM4", generation:"Zen 3", powerW:65 },
    { name:"Ryzen 5 5600", price:199, performance:135, brand:"AMD", cores:6, threads:12, baseClockGHz:3.5, boostClockGHz:4.4, socket:"AM4", generation:"Zen 3", powerW:65 },
    { name:"Ryzen 7 5700X", price:299, performance:170, brand:"AMD", cores:8, threads:16, baseClockGHz:3.4, boostClockGHz:4.6, socket:"AM4", generation:"Zen 3", powerW:65 },
    { name:"Ryzen 7 5800X3D", price:449, performance:260, brand:"AMD", cores:8, threads:16, baseClockGHz:3.4, boostClockGHz:4.5, socket:"AM4", generation:"Zen 3 X3D", powerW:105 },

    { name:"Ryzen 5 7600", price:229, performance:170, brand:"AMD", cores:6, threads:12, baseClockGHz:3.8, boostClockGHz:5.1, socket:"AM5", generation:"Zen 4", powerW:65 },
    { name:"Ryzen 7 7700", price:329, performance:210, brand:"AMD", cores:8, threads:16, baseClockGHz:3.6, boostClockGHz:5.3, socket:"AM5", generation:"Zen 4", powerW:65 },
    { name:"Ryzen 9 7900", price:429, performance:260, brand:"AMD", cores:12, threads:24, baseClockGHz:3.7, boostClockGHz:5.4, socket:"AM5", generation:"Zen 4", powerW:65 },

    { name:"Ryzen 9 7900X3D", price:599, performance:340, brand:"AMD", cores:12, threads:24, baseClockGHz:4.4, boostClockGHz:5.6, socket:"AM5", generation:"Zen 4 X3D", powerW:120 },
    { name:"Ryzen 7 7800X3D", price:449, performance:320, brand:"AMD", cores:8, threads:16, baseClockGHz:4.2, boostClockGHz:5.0, socket:"AM5", generation:"Zen 4 X3D", powerW:120 },
    { name:"Ryzen 9 7950X3D", price:699, performance:360, brand:"AMD", cores:16, threads:32, baseClockGHz:4.2, boostClockGHz:5.7, socket:"AM5", generation:"Zen 4 X3D", powerW:120 }

    ],





    // RAM
    ram: [
/* ===== DDR4 (Kingston) ===== */
{ name:"Kingston 16GB DDR4 3200MHz", price:60, performance:50, brand:"Kingston", type:"DDR4", capacityGB:16, frequencyMHz:3200, powerW:5 },
{ name:"Kingston 16GB DDR4 3600MHz", price:65, performance:55, brand:"Kingston", type:"DDR4", capacityGB:16, frequencyMHz:3600, powerW:5 },
{ name:"Kingston 32GB DDR4 3200MHz", price:110, performance:70, brand:"Kingston", type:"DDR4", capacityGB:32, frequencyMHz:3200, powerW:8 },
{ name:"Kingston 32GB DDR4 3600MHz", price:120, performance:75, brand:"Kingston", type:"DDR4", capacityGB:32, frequencyMHz:3600, powerW:8 },
{ name:"Kingston 64GB DDR4 3200MHz", price:220, performance:90, brand:"Kingston", type:"DDR4", capacityGB:64, frequencyMHz:3200, powerW:12 },
{ name:"Kingston 64GB DDR4 3600MHz", price:240, performance:95, brand:"Kingston", type:"DDR4", capacityGB:64, frequencyMHz:3600, powerW:12 },
/* ===== DDR4 (Corsair) ===== */
{ name:"Corsair 16GB DDR4 3200MHz", price:65, performance:52, brand:"Corsair", type:"DDR4", capacityGB:16, frequencyMHz:3200, powerW:5 },
{ name:"Corsair 16GB DDR4 3600MHz", price:70, performance:58, brand:"Corsair", type:"DDR4", capacityGB:16, frequencyMHz:3600, powerW:5 },
{ name:"Corsair 32GB DDR4 3200MHz", price:120, performance:72, brand:"Corsair", type:"DDR4", capacityGB:32, frequencyMHz:3200, powerW:8 },
{ name:"Corsair 32GB DDR4 3600MHz", price:130, performance:78, brand:"Corsair", type:"DDR4", capacityGB:32, frequencyMHz:3600, powerW:8 },
{ name:"Corsair 64GB DDR4 3200MHz", price:230, performance:92, brand:"Corsair", type:"DDR4", capacityGB:64, frequencyMHz:3200, powerW:12 },
{ name:"Corsair 64GB DDR4 3600MHz", price:250, performance:98, brand:"Corsair", type:"DDR4", capacityGB:64, frequencyMHz:3600, powerW:12 },
/* ===== DDR4 (G.Skill) ===== */
{ name:"G.Skill 16GB DDR4 3200MHz", price:62, performance:53, brand:"G.Skill", type:"DDR4", capacityGB:16, frequencyMHz:3200, powerW:5 },
{ name:"G.Skill 16GB DDR4 3600MHz", price:72, performance:59, brand:"G.Skill", type:"DDR4", capacityGB:16, frequencyMHz:3600, powerW:5 },
{ name:"G.Skill 32GB DDR4 3200MHz", price:118, performance:74, brand:"G.Skill", type:"DDR4", capacityGB:32, frequencyMHz:3200, powerW:8 },
{ name:"G.Skill 32GB DDR4 3600MHz", price:128, performance:80, brand:"G.Skill", type:"DDR4", capacityGB:32, frequencyMHz:3600, powerW:8 },
{ name:"G.Skill 64GB DDR4 3200MHz", price:235, performance:100, brand:"G.Skill", type:"DDR4", capacityGB:64, frequencyMHz:3200, powerW:12 },
{ name:"G.Skill 64GB DDR4 3600MHz", price:255, performance:100, brand:"G.Skill", type:"DDR4", capacityGB:64, frequencyMHz:3600, powerW:12 },
/* ===== DDR4 (Crucial) ===== */
{ name:"Crucial 16GB DDR4 3200MHz", price:58, performance:49, brand:"Crucial", type:"DDR4", capacityGB:16, frequencyMHz:3200, powerW:5 },
{ name:"Crucial 32GB DDR4 3200MHz", price:108, performance:69, brand:"Crucial", type:"DDR4", capacityGB:32, frequencyMHz:3200, powerW:8 },
{ name:"Crucial 64GB DDR4 3200MHz", price:228, performance:69, brand:"Crucial", type:"DDR4", capacityGB:32, frequencyMHz:3200, powerW:8 },
/* ===== DDR5 (Kingston) ===== */
{ name:"Kingston 16GB DDR5 5600MHz", price:110, performance:85, brand:"Kingston", type:"DDR5", capacityGB:16, frequencyMHz:5600, powerW:5 },
{ name:"Kingston 16GB DDR5 6000MHz", price:120, performance:92, brand:"Kingston", type:"DDR5", capacityGB:16, frequencyMHz:6000, powerW:5 },
{ name:"Kingston 32GB DDR5 5600MHz", price:170, performance:110, brand:"Kingston", type:"DDR5", capacityGB:32, frequencyMHz:5600, powerW:8 },
{ name:"Kingston 32GB DDR5 6000MHz", price:180, performance:120, brand:"Kingston", type:"DDR5", capacityGB:32, frequencyMHz:6000, powerW:8 },
{ name:"Kingston 64GB DDR5 5600MHz", price:310, performance:135, brand:"Kingston", type:"DDR5", capacityGB:64, frequencyMHz:5600, powerW:12 },
{ name:"Kingston 64GB DDR5 6000MHz", price:330, performance:145, brand:"Kingston", type:"DDR5", capacityGB:64, frequencyMHz:6000, powerW:12 },
/* ===== DDR5 (Corsair) ===== */
{ name:"Corsair 16GB DDR5 5600MHz", price:115, performance:88, brand:"Corsair", type:"DDR5", capacityGB:16, frequencyMHz:5600, powerW:5 },
{ name:"Corsair 16GB DDR5 6000MHz", price:125, performance:95, brand:"Corsair", type:"DDR5", capacityGB:16, frequencyMHz:6000, powerW:5 },
{ name:"Corsair 32GB DDR5 5600MHz", price:180, performance:115, brand:"Corsair", type:"DDR5", capacityGB:32, frequencyMHz:5600, powerW:8 },
{ name:"Corsair 32GB DDR5 6000MHz", price:190, performance:125, brand:"Corsair", type:"DDR5", capacityGB:32, frequencyMHz:6000, powerW:8 },
{ name:"Corsair 64GB DDR5 5600MHz", price:320, performance:140, brand:"Corsair", type:"DDR5", capacityGB:64, frequencyMHz:5600, powerW:12 },
{ name:"Corsair 64GB DDR5 6000MHz", price:340, performance:150, brand:"Corsair", type:"DDR5", capacityGB:64, frequencyMHz:6000, powerW:12 },

/* ===== DDR5 (G.Skill) ===== */
{ name:"G.Skill 16GB DDR5 6000MHz", price:130, performance:98, brand:"G.Skill", type:"DDR5", capacityGB:16, frequencyMHz:6000, powerW:5 },
{ name:"G.Skill 32GB DDR5 6000MHz", price:200, performance:130, brand:"G.Skill", type:"DDR5", capacityGB:32, frequencyMHz:6000, powerW:8 },
{ name:"G.Skill 64GB DDR5 6000MHz", price:350, performance:155, brand:"G.Skill", type:"DDR5", capacityGB:64, frequencyMHz:6000, powerW:12 },

/* ===== DDR5 (Crucial) ===== */
{ name:"Crucial 16GB DDR5 5600MHz", price:105, performance:84, brand:"Crucial", type:"DDR5", capacityGB:16, frequencyMHz:5600, powerW:5 },
{ name:"Crucial 32GB DDR5 5600MHz", price:165, performance:108, brand:"Crucial", type:"DDR5", capacityGB:32, frequencyMHz:5600, powerW:8 },
{ name:"Crucial 64GB DDR5 5600MHz", price:300, performance:130, brand:"Crucial", type:"DDR5", capacityGB:64, frequencyMHz:5600, powerW:12 }
],


    // Motherboards
   motherboard: [
  // ===================== ASUS =====================
  // --- AM4 ---
  { name:"ASUS PRIME B450-PLUS", brand:"ASUS", model:"PRIME B450-PLUS", chipset:"B450", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:110, performance:40, powerW:50, tier:"budget", features:["1G LAN"] },
  { name:"ASUS TUF B550-PLUS", brand:"ASUS", model:"TUF B550-PLUS", chipset:"B550", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:150, performance:45, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"ASUS ROG STRIX B550-F", brand:"ASUS", model:"ROG STRIX B550-F", chipset:"B550", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:175, performance:48, powerW:50, tier:"high", features:["2.5G LAN"] },

  // --- AM5 ---
  { name:"ASUS PRIME B650M-A", brand:"ASUS", model:"PRIME B650M-A", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"mATX", price:180, performance:50, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"ASUS TUF B650-PLUS", brand:"ASUS", model:"TUF B650-PLUS", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"ATX", price:210, performance:55, powerW:50, tier:"mid", features:["WiFi","2.5G LAN"] },
  { name:"ASUS ROG STRIX B650E-F", brand:"ASUS", model:"ROG STRIX B650E-F", chipset:"B650E", socket:"AM5", ramSupport:["DDR5"], formFactor:"ATX", price:265, performance:60, powerW:50, tier:"high", features:["WiFi","2.5G LAN","PCIe 5.0"] },

  // --- LGA1200 ---
  { name:"ASUS PRIME B460-PLUS", brand:"ASUS", model:"PRIME B460-PLUS", chipset:"B460", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"ATX", price:120, performance:40, powerW:50, tier:"budget", features:["1G LAN"] },
  { name:"ASUS PRIME B560-PLUS", brand:"ASUS", model:"PRIME B560-PLUS", chipset:"B560", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"ATX", price:140, performance:44, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"ASUS TUF Z490-PLUS", brand:"ASUS", model:"TUF Z490-PLUS", chipset:"Z490", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"ATX", price:175, performance:50, powerW:50, tier:"high", features:["2.5G LAN"] },

  // --- LGA1700 ---
  { name:"ASUS PRIME B760-PLUS D4", brand:"ASUS", model:"PRIME B760-PLUS D4", chipset:"B760", socket:"LGA1700", ramSupport:["DDR4"], formFactor:"ATX", price:175, performance:52, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"ASUS TUF B760M-PLUS D4", brand:"ASUS", model:"TUF B760M-PLUS D4", chipset:"B760", socket:"LGA1700", ramSupport:["DDR4"], formFactor:"mATX", price:185, performance:54, powerW:50, tier:"mid", features:["WiFi","2.5G LAN"] },
  { name:"ASUS ROG STRIX B760-F", brand:"ASUS", model:"ROG STRIX B760-F", chipset:"B760", socket:"LGA1700", ramSupport:["DDR5"], formFactor:"ATX", price:255, performance:60, powerW:50, tier:"high", features:["WiFi","2.5G LAN"] },

  // ===================== GIGABYTE =====================
  // --- AM4 ---
  { name:"Gigabyte B450 AORUS M", brand:"Gigabyte", model:"B450 AORUS M", chipset:"B450", socket:"AM4", ramSupport:["DDR4"], formFactor:"mATX", price:105, performance:40, powerW:50, tier:"budget", features:["1G LAN"] },
  { name:"Gigabyte B550M DS3H", brand:"Gigabyte", model:"B550M DS3H", chipset:"B550", socket:"AM4", ramSupport:["DDR4"], formFactor:"mATX", price:120, performance:42, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"Gigabyte B550 AORUS ELITE", brand:"Gigabyte", model:"B550 AORUS ELITE", chipset:"B550", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:165, performance:47, powerW:50, tier:"high", features:["2.5G LAN"] },

  // --- AM5 ---
  { name:"Gigabyte B650M DS3H", brand:"Gigabyte", model:"B650M DS3H", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"mATX", price:170, performance:50, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"Gigabyte B650 AORUS ELITE", brand:"Gigabyte", model:"B650 AORUS ELITE", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"ATX", price:230, performance:58, powerW:50, tier:"high", features:["WiFi","2.5G LAN"] },
  { name:"Gigabyte X670 AORUS ELITE", brand:"Gigabyte", model:"X670 AORUS ELITE", chipset:"X670", socket:"AM5", ramSupport:["DDR5"], formFactor:"ATX", price:290, performance:62, powerW:50, tier:"high", features:["WiFi","2.5G LAN","PCIe 5.0"] },

  // --- LGA1200 ---
  { name:"Gigabyte B460M DS3H", brand:"Gigabyte", model:"B460M DS3H", chipset:"B460", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"mATX", price:110, performance:40, powerW:50, tier:"budget", features:["1G LAN"] },
  { name:"Gigabyte B560M DS3H", brand:"Gigabyte", model:"B560M DS3H", chipset:"B560", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"mATX", price:125, performance:42, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"Gigabyte Z490 AORUS ELITE", brand:"Gigabyte", model:"Z490 AORUS ELITE", chipset:"Z490", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"ATX", price:180, performance:50, powerW:50, tier:"high", features:["2.5G LAN"] },

  // --- LGA1700 ---
  { name:"Gigabyte B760M DS3H DDR4", brand:"Gigabyte", model:"B760M DS3H DDR4", chipset:"B760", socket:"LGA1700", ramSupport:["DDR4"], formFactor:"mATX", price:150, performance:50, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"Gigabyte B760 GAMING X DDR4", brand:"Gigabyte", model:"B760 GAMING X DDR4", chipset:"B760", socket:"LGA1700", ramSupport:["DDR4"], formFactor:"ATX", price:175, performance:53, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"Gigabyte B760 AORUS ELITE AX", brand:"Gigabyte", model:"B760 AORUS ELITE AX", chipset:"B760", socket:"LGA1700", ramSupport:["DDR5"], formFactor:"ATX", price:220, performance:58, powerW:50, tier:"high", features:["WiFi","2.5G LAN"] },

  // ===================== MSI =====================
  // --- AM4 ---
  { name:"MSI B450 Tomahawk MAX", brand:"MSI", model:"B450 Tomahawk MAX", chipset:"B450", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:115, performance:40, powerW:50, tier:"budget", features:["1G LAN"] },
  { name:"MSI B550-A PRO", brand:"MSI", model:"B550-A PRO", chipset:"B550", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:145, performance:45, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"MSI MAG B550 TOMAHAWK", brand:"MSI", model:"MAG B550 TOMAHAWK", chipset:"B550", socket:"AM4", ramSupport:["DDR4"], formFactor:"ATX", price:175, performance:49, powerW:50, tier:"high", features:["2.5G LAN"] },

  // --- AM5 ---
  { name:"MSI PRO B650M-A WiFi", brand:"MSI", model:"PRO B650M-A WiFi", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"mATX", price:180, performance:50, powerW:50, tier:"mid", features:["WiFi","2.5G LAN"] },
  { name:"MSI MAG B650 TOMAHAWK WiFi", brand:"MSI", model:"MAG B650 TOMAHAWK WiFi", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"ATX", price:220, performance:58, powerW:50, tier:"high", features:["WiFi","2.5G LAN"] },
  { name:"MSI MPG B650 EDGE WiFi", brand:"MSI", model:"MPG B650 EDGE WiFi", chipset:"B650", socket:"AM5", ramSupport:["DDR5"], formFactor:"ATX", price:260, performance:60, powerW:50, tier:"high", features:["WiFi","2.5G LAN","PCIe 5.0"] },

  // --- LGA1200 ---
  { name:"MSI B460M PRO-VDH", brand:"MSI", model:"B460M PRO-VDH", chipset:"B460", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"mATX", price:105, performance:40, powerW:50, tier:"budget", features:["1G LAN"] },
  { name:"MSI B560M PRO-VDH", brand:"MSI", model:"B560M PRO-VDH", chipset:"B560", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"mATX", price:120, performance:44, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"MSI Z490-A PRO", brand:"MSI", model:"Z490-A PRO", chipset:"Z490", socket:"LGA1200", ramSupport:["DDR4"], formFactor:"ATX", price:160, performance:48, powerW:50, tier:"high", features:["2.5G LAN"] },

  // --- LGA1700 ---
  { name:"MSI B760M-P DDR4", brand:"MSI", model:"B760M-P DDR4", chipset:"B760", socket:"LGA1700", ramSupport:["DDR4"], formFactor:"mATX", price:150, performance:50, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"MSI PRO B760-P DDR4", brand:"MSI", model:"PRO B760-P DDR4", chipset:"B760", socket:"LGA1700", ramSupport:["DDR4"], formFactor:"ATX", price:175, performance:53, powerW:50, tier:"mid", features:["2.5G LAN"] },
  { name:"MSI MAG B760 TOMAHAWK WiFi", brand:"MSI", model:"MAG B760 TOMAHAWK WiFi", chipset:"B760", socket:"LGA1700", ramSupport:["DDR5"], formFactor:"ATX", price:240, performance:59, powerW:50, tier:"high", features:["WiFi","2.5G LAN"] }

],


    // Power Supplies
 psu: [
/* ================= CORSAIR ================= */
{ name:"Corsair 550W Bronze", brand:"Corsair", watt:550, efficiency:"Bronze", price:70, performance:30 },
{ name:"Corsair 550W Gold", brand:"Corsair", watt:550, efficiency:"Gold", price:90, performance:35 },

{ name:"Corsair 650W Bronze", brand:"Corsair", watt:650, efficiency:"Bronze", price:85, performance:35 },
{ name:"Corsair 650W Gold", brand:"Corsair", watt:650, efficiency:"Gold", price:110, performance:40 },

{ name:"Corsair 750W Gold", brand:"Corsair", watt:750, efficiency:"Gold", price:130, performance:45 },
{ name:"Corsair 750W Platinum", brand:"Corsair", watt:750, efficiency:"Platinum", price:160, performance:50 },

{ name:"Corsair 850W Gold", brand:"Corsair", watt:850, efficiency:"Gold", price:150, performance:50 },
{ name:"Corsair 850W Platinum", brand:"Corsair", watt:850, efficiency:"Platinum", price:190, performance:55 },

{ name:"Corsair 1000W Gold", brand:"Corsair", watt:1000, efficiency:"Gold", price:190, performance:55 },
{ name:"Corsair 1000W Platinum", brand:"Corsair", watt:1000, efficiency:"Platinum", price:230, performance:60 },


/* ================= DEEPCOOL ================= */
{ name:"Deepcool 550W Bronze", brand:"Deepcool", watt:550, efficiency:"Bronze", price:65, performance:28 },
{ name:"Deepcool 550W Gold", brand:"Deepcool", watt:550, efficiency:"Gold", price:85, performance:33 },

{ name:"Deepcool 650W Bronze", brand:"Deepcool", watt:650, efficiency:"Bronze", price:80, performance:33 },
{ name:"Deepcool 650W Gold", brand:"Deepcool", watt:650, efficiency:"Gold", price:105, performance:38 },

{ name:"Deepcool 750W Gold", brand:"Deepcool", watt:750, efficiency:"Gold", price:125, performance:43 },
{ name:"Deepcool 750W Platinum", brand:"Deepcool", watt:750, efficiency:"Platinum", price:155, performance:48 },

{ name:"Deepcool 850W Gold", brand:"Deepcool", watt:850, efficiency:"Gold", price:145, performance:48 },
{ name:"Deepcool 850W Platinum", brand:"Deepcool", watt:850, efficiency:"Platinum", price:185, performance:53 },

{ name:"Deepcool 1000W Gold", brand:"Deepcool", watt:1000, efficiency:"Gold", price:185, performance:52 },
{ name:"Deepcool 1000W Platinum", brand:"Deepcool", watt:1000, efficiency:"Platinum", price:225, performance:58 },


/* ================= MSI ================= */
{ name:"MSI 550W Bronze", brand:"MSI", watt:550, efficiency:"Bronze", price:68, performance:29 },
{ name:"MSI 550W Gold", brand:"MSI", watt:550, efficiency:"Gold", price:88, performance:34 },

{ name:"MSI 650W Bronze", brand:"MSI", watt:650, efficiency:"Bronze", price:83, performance:34 },
{ name:"MSI 650W Gold", brand:"MSI", watt:650, efficiency:"Gold", price:108, performance:39 },

{ name:"MSI 750W Gold", brand:"MSI", watt:750, efficiency:"Gold", price:135, performance:44 },
{ name:"MSI 750W Platinum", brand:"MSI", watt:750, efficiency:"Platinum", price:165, performance:49 },

{ name:"MSI 850W Gold", brand:"MSI", watt:850, efficiency:"Gold", price:155, performance:49 },
{ name:"MSI 850W Platinum", brand:"MSI", watt:850, efficiency:"Platinum", price:195, performance:54 },

{ name:"MSI 1000W Gold", brand:"MSI", watt:1000, efficiency:"Gold", price:200, performance:57 },
{ name:"MSI 1000W Platinum", brand:"MSI", watt:1000, efficiency:"Platinum", price:240, performance:62 },


/* ================= COOLER MASTER ================= */
{ name:"Cooler Master 550W Bronze", brand:"Cooler Master", watt:550, efficiency:"Bronze", price:67, performance:29 },
{ name:"Cooler Master 550W Gold", brand:"Cooler Master", watt:550, efficiency:"Gold", price:87, performance:34 },

{ name:"Cooler Master 650W Bronze", brand:"Cooler Master", watt:650, efficiency:"Bronze", price:82, performance:34 },
{ name:"Cooler Master 650W Gold", brand:"Cooler Master", watt:650, efficiency:"Gold", price:105, performance:39 },

{ name:"Cooler Master 750W Gold", brand:"Cooler Master", watt:750, efficiency:"Gold", price:130, performance:44 },
{ name:"Cooler Master 750W Platinum", brand:"Cooler Master", watt:750, efficiency:"Platinum", price:160, performance:49 },

{ name:"Cooler Master 850W Gold", brand:"Cooler Master", watt:850, efficiency:"Gold", price:150, performance:49 },
{ name:"Cooler Master 850W Platinum", brand:"Cooler Master", watt:850, efficiency:"Platinum", price:190, performance:54 },

{ name:"Cooler Master 1000W Gold", brand:"Cooler Master", watt:1000, efficiency:"Gold", price:195, performance:56 },
{ name:"Cooler Master 1000W Platinum", brand:"Cooler Master", watt:1000, efficiency:"Platinum", price:235, performance:61 },


/* ================= SEASONIC ================= */
{ name:"Seasonic 550W Bronze", brand:"Seasonic", watt:550, efficiency:"Bronze", price:75, performance:32 },
{ name:"Seasonic 550W Gold", brand:"Seasonic", watt:550, efficiency:"Gold", price:95, performance:37 },

{ name:"Seasonic 650W Bronze", brand:"Seasonic", watt:650, efficiency:"Bronze", price:90, performance:37 },
{ name:"Seasonic 650W Gold", brand:"Seasonic", watt:650, efficiency:"Gold", price:120, performance:42 },

{ name:"Seasonic 750W Gold", brand:"Seasonic", watt:750, efficiency:"Gold", price:150, performance:48 },
{ name:"Seasonic 750W Platinum", brand:"Seasonic", watt:750, efficiency:"Platinum", price:180, performance:53 },

{ name:"Seasonic 850W Gold", brand:"Seasonic", watt:850, efficiency:"Gold", price:170, performance:52 },
{ name:"Seasonic 850W Platinum", brand:"Seasonic", watt:850, efficiency:"Platinum", price:210, performance:57 },

{ name:"Seasonic 1000W Gold", brand:"Seasonic", watt:1000, efficiency:"Gold", price:210, performance:58 },
{ name:"Seasonic 1000W Platinum", brand:"Seasonic", watt:1000, efficiency:"Platinum", price:250, performance:65 }

],

  ssd: [
  // NVMe
  { name: "Samsung 512GB NVMe PCIe 4.0", price: 80, performance: 80, brand: "Samsung", type: "NVMe", capacityGB: 512, pcieGen: 4, readMB: 6900, writeMB: 5000, powerW: 5 },
  { name: "Samsung 1024GB NVMe PCIe 4.0", price: 120, performance: 95, brand: "Samsung", type: "NVMe", capacityGB: 1024, pcieGen: 4, readMB: 7000, writeMB: 5100, powerW: 5 },
  { name: "Samsung 2048GB NVMe PCIe 4.0", price: 220, performance: 115, brand: "Samsung", type: "NVMe", capacityGB: 2048, pcieGen: 4, readMB: 7450, writeMB: 6900, powerW: 5 },

  // Kingston NVMe
  { name: "Kingston 512GB NVMe PCIe 4.0", price: 70, performance: 75, brand: "Kingston", type: "NVMe", capacityGB: 512, pcieGen: 4, readMB: 3500, writeMB: 2800, powerW: 5 },
  { name: "Kingston 1024GB NVMe PCIe 4.0", price: 95, performance: 85, brand: "Kingston", type: "NVMe", capacityGB: 1024, pcieGen: 4, readMB: 3500, writeMB: 3000, powerW: 5 },
  { name: "Kingston 2048GB NVMe PCIe 4.0", price: 170, performance: 105, brand: "Kingston", type: "NVMe", capacityGB: 2048, pcieGen: 4, readMB: 5000, writeMB: 4500, powerW: 5 },

  // Corsair NVMe
  { name: "Corsair 512GB NVMe PCIe 4.0", price: 85, performance: 82, brand: "Corsair", type: "NVMe", capacityGB: 512, pcieGen: 4, readMB: 4950, writeMB: 4250, powerW: 5 },
  { name: "Corsair 1024GB NVMe PCIe 4.0", price: 130, performance: 98, brand: "Corsair", type: "NVMe", capacityGB: 1024, pcieGen: 4, readMB: 7000, writeMB: 6550, powerW: 5 },
  { name: "Corsair 2048GB NVMe PCIe 4.0", price: 240, performance: 120, brand: "Corsair", type: "NVMe", capacityGB: 2048, pcieGen: 4, readMB: 7100, writeMB: 6800, powerW: 5 },

  // SATA
  { name: "Samsung 512GB SATA", price: 60, performance: 55, brand: "Samsung", type: "SATA", capacityGB: 512, readMB: 560, writeMB: 530, powerW: 3 },
  { name: "Samsung 1024GB SATA", price: 90, performance: 65, brand: "Samsung", type: "SATA", capacityGB: 1024, readMB: 560, writeMB: 530, powerW: 3 },
  { name: "Samsung 2048GB SATA", price: 160, performance: 75, brand: "Samsung", type: "SATA", capacityGB: 2048, readMB: 560, writeMB: 530, powerW: 3 },

  { name: "Kingston 512GB SATA", price: 50, performance: 50, brand: "Kingston", type: "SATA", capacityGB: 512, readMB: 500, writeMB: 450, powerW: 3 },
  { name: "Kingston 1024GB SATA", price: 75, performance: 60, brand: "Kingston", type: "SATA", capacityGB: 1024, readMB: 520, writeMB: 480, powerW: 3 },
  { name: "Kingston 2048GB SATA", price: 140, performance: 70, brand: "Kingston", type: "SATA", capacityGB: 2048, readMB: 520, writeMB: 480, powerW: 3 },

  { name: "Corsair 512GB SATA", price: 55, performance: 52, brand: "Corsair", type: "SATA", capacityGB: 512, readMB: 540, writeMB: 500, powerW: 3 },
  { name: "Corsair 1024GB SATA", price: 85, performance: 62, brand: "Corsair", type: "SATA", capacityGB: 1024, readMB: 550, writeMB: 520, powerW: 3 },
  { name: "Corsair 2048GB SATA", price: 150, performance: 72, brand: "Corsair", type: "SATA", capacityGB: 2048, readMB: 550, writeMB: 520, powerW: 3 }
],


};

// Games database for performance estimation
const games = [
    { name: 'CS2 (Counter-Strike 2)', fpsMultiplier: 1.2, baseFps: 100 },
    { name: 'GTA V', fpsMultiplier: 0.8, baseFps: 60 },
    { name: 'Cyberpunk 2077', fpsMultiplier: 0.6, baseFps: 40 }
];

// ============================================
// STATE MANAGEMENT
// ============================================

// Selected components tracker
let selectedComponents = {
    cpu: null,
    gpu: null,
    ram: null,
    motherboard: null,
    psu: null,
    ssd: null,
};
let selectedResolution = 1080; // default 1080p
const GPU_SCALE_FOR_BALANCE = 3.2; // 105*3.2≈336 ~ max CPU 360

let savedBuildA = null;
let savedBuildB = null;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeSelects();
    renderGamesSection();
    attachEventListeners();
filterMotherboardsByCpu();
});

// Initialize all dropdown menus with component data
function initializeSelects() {
    populateSelect('cpu-select', components.cpu);
    populateSelect('gpu-select', components.gpu);
    populateSelect('ram-select', components.ram);
    populateSelect('motherboard-select', components.motherboard);
    populateSelect('psu-select', components.psu);
    populateSelect('ssd-select', components.ssd);
}
    renderGpuList();
    ["cpu","gpu","ram","motherboard","psu","ssd"].forEach(renderSelectList);

// Populate a select element with options from components array
function populateSelect(selectId, componentArray) {
    const selectElement = document.getElementById(selectId);
    selectElement.length = 1;
    componentArray.forEach((component, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${component.name} ($${component.price})`;
        selectElement.appendChild(option);
    });
}



function renderSelectList(type) {
  const selectEl = document.getElementById(`${type}-select`);
  if (!selectEl) return;

  const searchEl = document.getElementById(`${type}-search`);
  const sortEl = document.getElementById(`${type}-sort`);

  const q = (searchEl?.value || "").trim().toLowerCase();
  const mode = sortEl?.value || "perfDesc";

  const arr = components[type] || [];
  const prev = selectEl.value;

  // 1) filter
  let list = arr
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => (item?.name || "").toLowerCase().includes(q));

  // 2) sort
  list.sort((a, b) => {
    const A = a.item || {};
    const B = b.item || {};

    if (mode === "priceAsc") return (A.price ?? 0) - (B.price ?? 0);

    if (mode === "wattAsc") return (A.watt ?? 0) - (B.watt ?? 0); // для PSU

    if (mode === "valueDesc") {
      const va = (A.performance ?? 0) / Math.max(1, (A.price ?? 1));
      const vb = (B.performance ?? 0) / Math.max(1, (B.price ?? 1));
      return vb - va;
    }

    // perfDesc default
    return (B.performance ?? 0) - (A.performance ?? 0);
  });

  // 3) redraw select
  selectEl.length = 1; // keep "-- Select --"
  list.forEach(({ item, index }) => {
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = `${item.name} ($${item.price})`;
    selectEl.appendChild(opt);
  });

  // try restore selection
  if (prev !== "") selectEl.value = prev;
}


// Attach event listeners to all select elements
function attachEventListeners() {
    document.getElementById('cpu-select').addEventListener('change', handleComponentChange);
    document.getElementById('gpu-select').addEventListener('change', handleComponentChange);
    document.getElementById('ram-select').addEventListener('change', handleComponentChange);
    document.getElementById('motherboard-select').addEventListener('change', handleComponentChange);
    document.getElementById('psu-select').addEventListener('change', handleComponentChange);
    document.getElementById('ssd-select').addEventListener('change', handleComponentChange);
    document.getElementById("auto-build-btn").addEventListener("click", generateAutoBuild);
    document.getElementById('resolution-select').addEventListener('change', handleResolutionChange);
    ["cpu","gpu","ram","motherboard","psu","ssd"].forEach(type => {
    document.getElementById(`${type}-search`)?.addEventListener("input", () => renderSelectList(type));
    document.getElementById(`${type}-sort`)?.addEventListener("change", () => renderSelectList(type));
    const btnA = document.getElementById("save-build-a");
    const btnB = document.getElementById("save-build-b");
    if (btnA) btnA.addEventListener("click", () => saveBuild("A"));
    if (btnB) btnB.addEventListener("click", () => saveBuild("B"));
});
}


// ============================================
// COMPONENT SELECTION HANDLER
// ============================================

function handleComponentChange(event) {
    const selectId = event.target.id;
    const selectedIndex = event.target.value;

        let componentType = null;
    let componentArray = null;

    switch (selectId) {
        case 'cpu-select':
            componentType = 'cpu';
            componentArray = components.cpu;
            break;

        case 'gpu-select':
            componentType = 'gpu';
            componentArray = components.gpu;
            break;

        case 'ram-select':
            componentType = 'ram';
            componentArray = components.ram;
            break;

        case 'motherboard-select':
            componentType = 'motherboard';
            componentArray = components.motherboard;
            break;

        case 'psu-select':
            componentType = 'psu';
            componentArray = components.psu;
            break;

    case 'ssd-select':
      componentType = 'ssd';
      componentArray = components.ssd;
      break;

    default:
      return;
    }

    // Update selected components
    if (selectedIndex === '') {
        selectedComponents[componentType] = null;
    } else {
        selectedComponents[componentType] = componentArray[Number(selectedIndex)];
    }

    if (componentType === "cpu") {
    filterMotherboardsByCpu();
  }

    updateUI();
}


// ============================================
// UI UPDATE FUNCTIONS
// ============================================

function updateUI() {
    // Update component displays in PC case
    updateComponentDisplay('cpu');
    updateComponentDisplay('gpu');
    updateComponentDisplay('ram');
    updateComponentDisplay('motherboard');
    updateComponentDisplay('psu');
    updateComponentDisplay('ssd');
   

    // Update price and performance
    updateBuildStats();

    // Update games section
    updateGamesPerformance();

    updateGpuInfo();

    updateCpuInfo();

    checkCompatibility();

    checkRamCompatibility();

    checkPsuRequirement();

    updateSsdInfo();

    updateTotalPower();

    updateMotherboardInfo();

    updatePsuRecommendation();

    updateUpgradeScore();

    analyzeBuildPurpose();

    generateSmartRecommendations();
    
  
}

// Update a single component display in the PC case
function updateComponentDisplay(componentType) {
    const component = selectedComponents[componentType];
    const displayElement = document.getElementById(`${componentType}-display`);
    const priceElement = document.getElementById(`${componentType}-price`);

  if (!displayElement || !priceElement) return; // ✅ защита

    if (component) {
        displayElement.textContent = component.name;
        priceElement.textContent = `$${component.price}`;
    } else {
        displayElement.textContent = `Select ${componentType.toUpperCase()}`;
        priceElement.textContent = '$0';
    }
}

function updateGpuInfo() {
    const box = document.getElementById('gpu-info');
    if (!box) return;

    const gpu = selectedComponents.gpu;
    if (!gpu) {
        box.innerHTML = "Select a GPU to see details.";
        return;
    }

    const brand = gpu.brand ?? "—";
    const vram = gpu.vramGB ?? "—";
    const memType = gpu.memoryType ?? "—";
    const boost = gpu.boostMHz ?? "—";
    const series = gpu.series ?? "—";

    box.innerHTML =
    `<b>${gpu.name}</b><br>` +
    `Brand: ${brand}<br>` +
    `VRAM: ${vram} GB<br>` +
    `Memory Type: ${memType}<br>` +
    `Boost Clock: ${boost} MHz<br>` +
    `Series: ${series}`;
}
function updateCpuInfo() {
  const box = document.getElementById("cpu-info");
  if (!box) return;

  const cpu = selectedComponents.cpu;

  if (!cpu) {
    box.innerHTML = "Select a CPU to see details.";
    return;
  }

  const brand = cpu.brand ?? "—";
  const cores = cpu.cores ?? "—";
  const threads = cpu.threads ?? "—";
  const base = cpu.baseClockGHz ?? "—";
  const boost = cpu.boostClockGHz ?? "—";
  const socket = cpu.socket ?? "—";
  const gen = cpu.generation ?? "—";

  box.innerHTML =
    `<b>${cpu.name}</b><br>` +
    `Brand: ${brand}<br>` +
    `Cores: ${cores}<br>` +
    `Threads: ${threads}<br>` +
    `Base Clock: ${base} GHz<br>` +
    `Boost Clock: ${boost} GHz<br>` +
    `Socket: ${socket}<br>` +
    `Generation: ${gen}`;
}

function updateSsdInfo() {
  const box = document.getElementById("ssd-info");
  if (!box) return;

  const ssd = selectedComponents.ssd;

  if (!ssd) {
    box.innerHTML = "Select an SSD to see details.";
    return;
  }

  const cap = ssd.capacityGB ?? "—";
  const type = ssd.type ?? "—";
  const brand = ssd.brand ?? "—";
  const read = ssd.readMB ?? "—";
  const write = ssd.writeMB ?? "—";
  const pcie = ssd.pcieGen ? `PCIe ${ssd.pcieGen}.0` : "";

  box.innerHTML =
    `<b>${ssd.name}</b><br>` +
    `Brand: ${brand}<br>` +
    `Type: ${type}<br>` +
    `Capacity: ${cap} GB<br>` +
    (type === "NVMe" ? `Interface: ${pcie}<br>` : "") +
    `Read: ${read} MB/s<br>` +
    `Write: ${write} MB/s`;
}

function checkCompatibility() {
  const warningBox = document.getElementById("compatibility-warning");
  if (!warningBox) return;

  const cpu = selectedComponents.cpu;
  const mb = selectedComponents.motherboard;

  if (!cpu || !mb) {
    warningBox.innerHTML = "";
    return;
  }

  if (cpu.socket !== mb.socket) {
    warningBox.innerHTML = "⚠️ CPU and Motherboard sockets are incompatible!";
    warningBox.style.color = "red";
  } else {
    warningBox.innerHTML = "✅ CPU and Motherboard are compatible.";
    warningBox.style.color = "lime";
  }
}

function checkPsuRequirement() {
  const box = document.getElementById("psu-warning");
  if (!box) return;

  const gpu = selectedComponents.gpu;
  const psu = selectedComponents.psu;

  if (!gpu || !psu) {
    box.innerHTML = "";
    return;
  }

  const required = gpu.minPsuW;
  const available = psu.watt;

  if (available < required) {
    box.innerHTML = `⚠️ PSU too weak: ${available}W selected, GPU needs at least ${required}W.`;
    box.style.color = "red";
  } else {
    box.innerHTML = `✅ PSU OK: ${available}W selected (GPU needs ${required}W+).`;
    box.style.color = "lime";
  }
}

function checkRamCompatibility() {
  const box = document.getElementById("ram-warning");
  if (!box) return;

  const ram = selectedComponents.ram;
  const mb = selectedComponents.motherboard;

  if (!ram || !mb) {
    box.innerHTML = "";
    return;
  }

  const supported = mb.ramSupport ?? [];
  if (!supported.includes(ram.type)) {
    box.innerHTML = `⚠️ RAM incompatible: ${ram.type} выбран, а плата поддерживает ${supported.join("/")}.`;
    box.style.color = "red";
  } else {
    box.innerHTML = `✅ RAM compatible: ${ram.type} поддерживается платой (${supported.join("/")}).`;
    box.style.color = "lime";
  }
}
function updateSsdInfo() {
  const box = document.getElementById("ssd-info");
  if (!box) return;

  const ssd = selectedComponents.ssd;

  if (!ssd) {
    box.innerHTML = "Select an SSD to see details.";
    return;
  }

  const cap = ssd.capacityGB ?? "—";
  const type = ssd.type ?? "—";
  const brand = ssd.brand ?? "—";
  const read = ssd.readMB ?? "—";
  const write = ssd.writeMB ?? "—";
  const pcie = ssd.pcieGen ? `PCIe ${ssd.pcieGen}.0` : "";

  box.innerHTML =
    `<b>${ssd.name}</b><br>` +
    `Brand: ${brand}<br>` +
    `Type: ${type}<br>` +
    `Capacity: ${cap} GB<br>` +
    (type === "NVMe" ? `Interface: ${pcie}<br>` : "") +
    `Read: ${read} MB/s<br>` +
    `Write: ${write} MB/s`;
}



function updateMotherboardInfo() {
  const box = document.getElementById("motherboard-info");
  if (!box) return;

  const mb = selectedComponents.motherboard;
  if (!mb) {
    box.innerHTML = "Select a Motherboard to see details.";
    return;
  }

  const brand = mb.brand ?? "—";
  const model = mb.model ?? "—";
  const chipset = mb.chipset ?? "—";
  const socket = mb.socket ?? "—";
  const ram = (mb.ramSupport ?? []).join(" / ") || "—";
  const ff = mb.formFactor ?? "—";
  const tier = mb.tier ?? "—";
  const feats = (mb.features ?? []).join(", ") || "—";

  box.innerHTML =
    `<b>${mb.name}</b><br>` +
    `Brand: ${brand}<br>` +
    `Model: ${model}<br>` +
    `Chipset: ${chipset}<br>` +
    `Socket: ${socket}<br>` +
    `RAM Support: ${ram}<br>` +
    `Form Factor: ${ff}<br>` +
    `Tier: ${tier}<br>` +
    `Features: ${feats}`;
}




function filterMotherboardsByCpu() {
  const cpu = selectedComponents.cpu;
  const mbSelect = document.getElementById("motherboard-select");
  if (!mbSelect) return;

  // если CPU не выбран — включаем все материнки
  if (!cpu) {
    for (let i = 0; i < mbSelect.options.length; i++) {
      mbSelect.options[i].disabled = false;
    }
    return;
  }

  const cpuSocket = cpu.socket;

  for (let i = 0; i < mbSelect.options.length; i++) {
    const opt = mbSelect.options[i];

    if (opt.value === "") continue; // "-- Select Motherboard --"

    const mb = components.motherboard[Number(opt.value)];
    opt.disabled = (mb.socket !== cpuSocket);
  }

  // если сейчас выбрана несовместимая плата — сбросить выбор
  const currentIndex = mbSelect.value;
  if (currentIndex !== "" && mbSelect.options[mbSelect.selectedIndex].disabled) {
    mbSelect.value = "";
    selectedComponents.motherboard = null;
    updateUI();
  }
}

function handleResolutionChange(event) {
  selectedResolution = Number(event.target.value) || 1080;

  const box = document.getElementById("resolution-info");
  if (box) {
    const label = selectedResolution === 1080 ? "1080p" : selectedResolution === 1440 ? "1440p" : "4K";
  box.innerHTML = `Selected: <b>${label}</b>. Higher resolution reduces FPS.`;
  }

  updateGamesPerformance(); // обновляем только FPS
}



function updateUpgradeScore() {
  const scoreEl = document.getElementById("upgrade-score");
  const textEl = document.getElementById("upgrade-text");
  if (!scoreEl || !textEl) return;

  const cpu = selectedComponents.cpu;
  const mb = selectedComponents.motherboard;
  const ram = selectedComponents.ram;
  const psu = selectedComponents.psu;
  const gpu = selectedComponents.gpu;

  // если нет базы — не считаем
  if (!cpu || !mb) {
    scoreEl.textContent = "0";
    textEl.textContent = "Select CPU + Motherboard to evaluate upgrade readiness.";
    textEl.style.color = "gray";
    return;
  }

  let score = 0;
  const reasons = [];

  // 1) Socket future-proof
  if (cpu.socket === "AM5") {
    score += 45;
    reasons.push("AM5 socket (best for future upgrades)");
  } else if (cpu.socket === "LGA1700") {
    score += 30;
    reasons.push("LGA1700 socket (limited future)");
  } else if (cpu.socket === "AM4" || cpu.socket === "LGA1200") {
    score += 15;
    reasons.push("Older socket (upgrade options are limited)");
  }

  // 2) DDR5 bonus
  const mbRam = mb.ramSupport || [];
  if (mbRam.includes("DDR5")) {
    score += 20;
    reasons.push("DDR5 supported");
  } else {
    score += 10;
    reasons.push("DDR4 only");
  }

  // 3) Motherboard tier (по цене как приближение)
  // (Ты потом можешь заменить на tier из данных платы)
  if ((mb.price ?? 0) >= 240) {
    score += 20;
    reasons.push("High-tier motherboard");
  } else if ((mb.price ?? 0) >= 170) {
    score += 15;
    reasons.push("Mid-tier motherboard");
  } else {
    score += 10;
    reasons.push("Entry-tier motherboard");
  }

  // 4) PSU headroom bonus
  // считаем потребление и запас
  const totalPower =
    (cpu?.powerW ?? 0) +
    (gpu?.powerW ?? 0) +
    (mb?.powerW ?? 0) +
    (ram?.powerW ?? 0) +
    ((selectedComponents.ssd?.powerW) ?? 0);

  if (psu && typeof psu.watt === "number") {
    const headroom = psu.watt - Math.ceil(totalPower * 1.25);
    if (headroom >= 200) {
      score += 15;
      reasons.push("Good PSU headroom for upgrades");
    } else if (headroom >= 50) {
      score += 10;
      reasons.push("PSU headroom is okay");
    } else {
      score += 5;
      reasons.push("PSU headroom is low");
    }
  } else {
    score += 0;
    reasons.push("No PSU selected");
  }

  // ограничим 0..100
  score = Math.max(0, Math.min(100, score));

  // вывод
  scoreEl.textContent = String(score);

  // цвет
  if (score >= 75) textEl.style.color = "lime";
  else if (score >= 50) textEl.style.color = "orange";
  else textEl.style.color = "red";

  // текст
  let label = "Low";
  if (score >= 75) label = "High";
  else if (score >= 50) label = "Medium";

  textEl.textContent = `Upgrade Ready: ${label} — ${reasons.join(", ")}.`;
}


// Calculate and update build stats (total price and performance)
function updateBuildStats() {
  let totalPrice = 0;
  let totalPerformance = 0;
  let cpuPerformance = 0;
  let gpuPerformance = 0;

  Object.keys(selectedComponents).forEach((key) => {
    const part = selectedComponents[key];
    if (part) {
      totalPrice += Number(part.price || 0);
      totalPerformance += Number(part.performance || 0);

      if (key === "cpu") cpuPerformance = Number(part.performance || 0);
      if (key === "gpu") gpuPerformance = Number(part.performance || 0);
    }
  });

  const priceEl = document.getElementById("total-price");
  if (priceEl) priceEl.textContent = `$${totalPrice}`;

  const perfScore = Math.round(cpuPerformance * 0.4 + gpuPerformance * 0.6);
  const perfEl = document.getElementById("performance-score");
  if (perfEl) perfEl.textContent = String(perfScore);
  

// Performance score calculation: CPU * 0.4 + GPU * 0.6
const performanceScore = Math.round((cpuPerformance * 0.4 + gpuPerformance * 0.6));
document.getElementById('performance-score').textContent = performanceScore;

// ✅ Value Score (Performance per Dollar)
const valueScoreEl = document.getElementById("value-score");
if (valueScoreEl) {
  if (totalPrice > 0) {
    const valueScore = (performanceScore / totalPrice) * 100; // *100 чтобы было красивее
    valueScoreEl.textContent = valueScore.toFixed(2);
  } else {
    valueScoreEl.textContent = "0";
  }
}
  
  // Value Score
  let valueScore = 0;
  if (totalPrice > 0) valueScore = (totalPerformance / totalPrice).toFixed(3);

  const valueEl = document.getElementById("value-score");
  if (valueEl) valueEl.textContent = String(valueScore);

 // Bottleneck warning (normalized)
const bottleneckEl = document.getElementById("bottleneck-warning");
if (bottleneckEl) {
  if (cpuPerformance && gpuPerformance) {
    const maxCpu = Math.max(...components.cpu.map(c => c.performance || 0));
    const maxGpu = Math.max(...components.gpu.map(g => g.performance || 0));

    const cpuPct = maxCpu ? cpuPerformance / maxCpu : 0;
    const gpuPct = maxGpu ? gpuPerformance / maxGpu : 0;

    const diffPct = cpuPct - gpuPct; // + => CPU stronger, - => GPU stronger

    const TH = 0.18; // порог 18% (можно 0.15–0.25)

    if (diffPct > TH) {
      bottleneckEl.textContent = "⚠️ GPU Bottleneck Detected (GPU is weaker)";
      bottleneckEl.style.color = "red";
    } else if (diffPct < -TH) {
      bottleneckEl.textContent = "⚠️ CPU Bottleneck Detected (CPU is weaker)";
      bottleneckEl.style.color = "red";
    } else {
      bottleneckEl.textContent = "✅ Balanced build";
      bottleneckEl.style.color = "lime";
    }
  } else {
    bottleneckEl.textContent = "";
  }
}
}


// ============================================
// GAMES PERFORMANCE SECTION
// ============================================

// Render the games section with game cards
function renderGamesSection() {
    const gamesContainer = document.getElementById('games-container');
    gamesContainer.innerHTML = '';

    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <div class="game-name">${game.name}</div>
            <div class="game-fps-label">Estimated FPS</div>
            <div class="game-fps" id="fps-${game.name.replace(/\s+/g, '-').toLowerCase()}">0</div>
            <div class="fps-bar">
                <div class="fps-fill" id="bar-${game.name.replace(/\s+/g, '-').toLowerCase()}"></div>
            </div>
        `;
        gamesContainer.appendChild(gameCard);
    });
}

// Update FPS values for all games based on current build
function updateGamesPerformance() {
  const cpuPerformance = selectedComponents.cpu ? selectedComponents.cpu.performance : 0;
  const gpuPerformance = selectedComponents.gpu ? selectedComponents.gpu.performance : 0;

  const performanceScore = (cpuPerformance * 0.4 + gpuPerformance * 0.6);

  // Resolution multiplier (higher resolution = lower FPS)
  let resMult = 1;
  if (selectedResolution === 1440) resMult = 0.78;
  if (selectedResolution === 2160) resMult = 0.55;

  games.forEach(game => {
    const estimatedFps = Math.round((performanceScore * game.fpsMultiplier + game.baseFps) * resMult);

    const fpsId = game.name.replace(/\s+/g, '-').toLowerCase();
    const fpsElement = document.getElementById(`fps-${fpsId}`);
    if (fpsElement) fpsElement.textContent = estimatedFps;

    const barElement = document.getElementById(`bar-${fpsId}`);
    if (barElement) {
      const barWidth = Math.min((estimatedFps / 240) * 100, 100);
      barElement.style.width = `${barWidth}%`;
    }
  });
}










// ============================================
// UTILITY FUNCTIONS
// ============================================

// Reset build to empty state
function resetBuild() {
  selectedComponents = {
    cpu: null,
    gpu: null,
    ram: null,
    motherboard: null,
    psu: null,
    ssd: null
  };

  document.getElementById('cpu-select').value = '';
  document.getElementById('gpu-select').value = '';
  document.getElementById('ram-select').value = '';
  document.getElementById('motherboard-select').value = '';
  document.getElementById('psu-select').value = '';
  document.getElementById('ssd-select').value = '';

  updateUI();
}
function updateTotalPower() {
  const el = document.getElementById("total-power");
  if (!el) return;

  let total = 0;

  Object.values(selectedComponents).forEach((component) => {
    if (component && typeof component.powerW === "number") {
      total += component.powerW;
    }
  });

  el.textContent = `${total}W`;
}


function updatePsuRecommendation() {
  const box = document.getElementById("psu-recommend");
  if (!box) return;

  const cpu = selectedComponents.cpu;
  const gpu = selectedComponents.gpu;
  const mb  = selectedComponents.motherboard;
  const ram = selectedComponents.ram;
  const ssd = selectedComponents.ssd;
  const psu = selectedComponents.psu;

  // если вообще сборка пустая — ничего не пишем
  if (!cpu && !gpu && !mb && !ram && !ssd) {
    box.innerHTML = "";
    return;
  }

  const totalPower =
    (cpu?.powerW ?? 0) +
    (gpu?.powerW ?? 0) +
    (mb?.powerW ?? 0) +
    (ram?.powerW ?? 0) +
    (ssd?.powerW ?? 0);

  // запас 35% (можно 25%, но 35% выглядит “как у взрослых”)
  const recommended = Math.ceil(totalPower * 1.35);
  const minByGpu = gpu?.minPsuW ?? 0;
  const finalRecommended = Math.max(recommended, minByGpu);

  if (!psu) {
    box.innerHTML = `🔌 Recommended PSU: <b>${finalRecommended}W+</b> (includes headroom)`;
    box.style.color = "white";
    return;
  }

  const available = psu.watt ?? 0;

  if (available < finalRecommended) {
    box.innerHTML = `⚠️ Recommended PSU: <b>${finalRecommended}W+</b>, but you selected <b>${available}W</b>.`;
    box.style.color = "red";
  } else {
    box.innerHTML = `✅ Recommended PSU: <b>${finalRecommended}W+</b>. You selected <b>${available}W</b>.`;
    box.style.color = "lime";
  }
}


function getTierFromBudget(totalBudget) {
  if (totalBudget < 1200) return "budget";
  if (totalBudget < 2000) return "mid";
  return "high";
}






function generateAutoBuild() {
  const budgetInput = document.getElementById("budget-input");
  const infoBox = document.getElementById("auto-build-info");

  const totalBudget = Number(budgetInput.value);

  if (!totalBudget || totalBudget <= 0) {
    infoBox.textContent = "Please enter a valid budget.";
    infoBox.style.color = "red";
    return;
  }

  // Бюджетные доли (можно менять потом)
  const gpuBudget = totalBudget * 0.45;
const cpuBudget = totalBudget * 0.30;
 const mbBudget = Math.max(totalBudget * 0.10, 200);
  const ramBudget = totalBudget * 0.10;
  const ssdBudget = totalBudget * 0.05;


  // 1) GPU и CPU (по performance в пределах бюджета)
 let gpu = getBestComponent(components.gpu, gpuBudget);
let cpu = getBestComponent(components.cpu, cpuBudget);

if (!gpu || !cpu) {
  infoBox.textContent = "Budget too low for a valid CPU/GPU.";
  infoBox.style.color = "red";
  return;
}

// ===== BALANCE CHECK (simple) =====
const ratio = 0.70;

// Если CPU слишком слабый для GPU → ищем лучший CPU, который дотягивает
if ((cpu.performance ?? 0) < (gpu.performance ?? 0) * ratio) {
  const minCpuPerf = Math.ceil((gpu.performance ?? 0) * ratio);
  const betterCpu = getBestComponentMinPerformance(components.cpu, cpuBudget, minCpuPerf);
  if (betterCpu) cpu = betterCpu;
}

// Если GPU слишком слабый для CPU → ищем лучший GPU, который дотягивает
if ((gpu.performance ?? 0) < (cpu.performance ?? 0) * ratio) {
  const minGpuPerf = Math.ceil((cpu.performance ?? 0) * ratio);
  const betterGpu = getBestComponentMinPerformance(components.gpu, gpuBudget, minGpuPerf);
  if (betterGpu) gpu = betterGpu;
}


  // 2) Motherboard — строго под сокет CPU
  const motherboard = getBestMotherboardForCpu(cpu, mbBudget, totalBudget);

  if (!motherboard) {
    infoBox.textContent = `No motherboard found for CPU socket ${cpu.socket} within MB budget.`;
    infoBox.style.color = "red";
    return;
  }

  // 3) RAM — под поддерживаемый тип платы (DDR4/DDR5)
  const ram = getBestRamForMotherboard(motherboard, ramBudget);

  if (!ram) {
    infoBox.textContent = `No RAM found compatible with motherboard (${(motherboard.ramSupport || []).join("/")}) within RAM budget.`;
    infoBox.style.color = "red";
    return;
  }

  // 4) SSD (любой в пределах бюджета)
  const ssd = getBestComponent(components.ssd, ssdBudget);

  // 5) PSU — достаточно мощный: max(gpu.minPsuW, totalPower+headroom)
  const psu = getBestPsuForBuild(cpu, gpu, motherboard, ram, ssd);

  if (!psu) {
    infoBox.textContent = "No PSU found that meets the build requirements.";
    infoBox.style.color = "red";
    return;
  }

  // Записываем в selectedComponents
  selectedComponents.cpu = cpu;
  selectedComponents.gpu = gpu;
  selectedComponents.motherboard = motherboard;
  selectedComponents.ram = ram;
  selectedComponents.ssd = ssd || null;
  selectedComponents.psu = psu;

  // Обновляем UI
  updateUI();

  // (опционально) выставить значения dropdown'ов, чтобы визуально совпало
  setSelectByObject("cpu-select", components.cpu, cpu);
  setSelectByObject("gpu-select", components.gpu, gpu);
  setSelectByObject("motherboard-select", components.motherboard, motherboard);
  setSelectByObject("ram-select", components.ram, ram);
  setSelectByObject("ssd-select", components.ssd, ssd);
  setSelectByObject("psu-select", components.psu, psu);

  infoBox.textContent = "✅ Smart auto build generated (with compatibility).";
  infoBox.style.color = "lime";
}









function getBestMotherboardForCpu(cpu, maxPrice, totalBudget) {
  const list = components.motherboard || [];
  let best = null;

  const desiredTier = getTierFromBudget(totalBudget); // budget/mid/high
  const tierRank = { budget: 1, mid: 2, high: 3 };

  for (const mb of list) {
    if (!mb) continue;
    if (typeof mb.price !== "number") continue;

    if (mb.socket !== cpu.socket) continue;
    if (mb.price > maxPrice) continue;

    // если tier не указан — считаем mid
    const mbTier = mb.tier || "mid";

    // приоритет: брать платы нужного tier,
    // но если нет — можно взять ближайший (ниже/выше) в рамках бюджета
    const mbScore =
      (tierRank[mbTier] === tierRank[desiredTier] ? 1000 : 0) +
      (mb.performance ?? 0);

    if (!best || mbScore > best.__score) {
      best = mb;
      best.__score = mbScore; // временно для сравнения
    }
  }

  if (best && best.__score) delete best.__score;
  return best;
}

function getBestRamForMotherboard(mb, maxPrice) {
  const supported = mb.ramSupport || []; // ["DDR4"] или ["DDR5"] или ["DDR4","DDR5"]
  const list = components.ram || [];
  let best = null;

  for (const ram of list) {
    if (!ram) continue;
    if (typeof ram.price !== "number") continue;

    // у RAM у тебя поле type: "DDR4"/"DDR5"
    if (!supported.includes(ram.type)) continue;
    if (ram.price > maxPrice) continue;

    if (!best || (ram.performance ?? 0) > (best.performance ?? 0)) {
      best = ram;
    }
  }
  return best;
}

function getBestPsuForBuild(cpu, gpu, mb, ram, ssd) {
  const list = components.psu || [];

  // сумма powerW (если где-то нет — считаем 0)
  const totalPower =
    (cpu?.powerW ?? 0) +
    (gpu?.powerW ?? 0) +
    (mb?.powerW ?? 0) +
    (ram?.powerW ?? 0) +
    (ssd?.powerW ?? 0);

  // запас (headroom) 25%
  const neededByTotal = Math.ceil(totalPower * 1.35);

  // минимум по GPU (у тебя minPsuW)
  const neededByGpu = gpu?.minPsuW ?? 0;

  const required = Math.max(neededByTotal, neededByGpu);

  // выбираем самый "дешёвый подходящий" или самый "близкий" — сделаем самый дешевый
  let best = null;
  for (const psu of list) {
    if (!psu) continue;
    const watt = psu.watt ?? 0;
    if (watt < required) continue;

    if (!best || (psu.price ?? 999999) < (best.price ?? 999999)) {
      best = psu;
    }
  }
  return best;
}

// чтобы после автоподбора dropdown'ы показывали выбранное
function setSelectByObject(selectId, array, obj) {
  const el = document.getElementById(selectId);
  if (!el) return;
  if (!obj) {
    el.value = "";
    return;
  }
  const idx = array.indexOf(obj);
  el.value = idx >= 0 ? String(idx) : "";
}




function getBestComponent(array, maxPrice) {
  let best = null;

  array.forEach(item => {
    if (item.price <= maxPrice) {
      if (!best || item.performance > best.performance) {
        best = item;
      }
    }
  });

  return best;
}

function getBestComponentMinPerformance(array, maxPrice, minPerf) {
  let best = null;

  for (const item of array) {
    if (!item) continue;
    if (typeof item.price !== "number") continue;
    if (item.price > maxPrice) continue;

    const perf = item.performance ?? 0;
    if (perf < minPerf) continue;

    if (!best || perf > (best.performance ?? 0)) {
      best = item;
    }
  }

  return best;
}


function analyzeBuildPurpose() {
  const el = document.getElementById("build-purpose");
  const hint = document.getElementById("purpose-hint");
  if (!el || !hint) return;

  const cpu = selectedComponents.cpu;
  const gpu = selectedComponents.gpu;
  const ram = selectedComponents.ram;
  const mb  = selectedComponents.motherboard;

  if (!cpu && !gpu) {
    el.textContent = "—";
    hint.textContent = "";
    hint.style.color = "";
    return;
  }

  const cpuPerf = cpu?.performance ?? 0;
  const gpuPerf = gpu?.performance ?? 0;

const bal = getBalance(cpuPerf, gpuPerf);
const ratio = bal.ratio;

const highEnd = cpuPerf >= 300 && gpuPerf >= 100; 
  gpu?.name?.includes("5080") ||
  gpu?.name?.includes("4090");


  const isModernPlatform =
    (mb?.socket === "AM5") ||
    (mb?.socket === "LGA1700");

  const isDDR5 =
    (ram?.type === "DDR5") ||
    (mb?.ramSupport?.includes("DDR5"));

  const ramGB = ram?.capacityGB ?? 0;
  const lotsOfRam = ramGB >= 32;

  let purpose = "Balanced Build";
  let text = "Good overall balance for mixed tasks.";
  let color = "lime";

  // ====== КЛАССИФИКАЦИЯ ======

  if (highEnd) {
    purpose = "Enthusiast Gaming / Workstation";
    text = "High-end CPU and GPU. Excellent for gaming and professional workloads.";
    color = "cyan";
  }

  else if (cpuPerf === 0 && gpuPerf > 0) {
    purpose = "GPU Build (Gaming / Graphics)";
    text = "GPU selected, CPU not selected yet.";
    color = "cyan";
  }

  else if (gpuPerf === 0 && cpuPerf > 0) {
    purpose = "CPU Build (Work / Productivity)";
    text = "CPU selected, GPU not selected yet.";
    color = "cyan";
  }

   else if (ratio !== null) {
  if (bal.label === "gpu_heavy") {
    purpose = "GPU-Focused Gaming Build";
    text = "Heavily GPU-focused. Great for high resolution, but watch CPU bottleneck warnings.";
    color = "deepskyblue";
  } else if (bal.label === "gpu_light") {
    purpose = "Gaming-Focused Build";
    text = "Slight GPU advantage (normal for gaming).";
    color = "deepskyblue";
  } else if (bal.label === "cpu_heavy") {
    purpose = "CPU-Focused Workstation";
    text = "CPU much stronger than GPU. Great for work tasks, weaker for heavy gaming.";
    color = "orange";
  } else if (bal.label === "cpu_light") {
    purpose = "Productivity / Balanced Work";
    text = "CPU advantage. Good for editing, multitasking, coding.";
    color = "orange";
  } else {
    purpose = "Balanced Build";
    text = "CPU and GPU are close — best universal balance.";
    color = "lime";
  }
}

  // ====== УСИЛЕНИЕ ПО ПЛАТФОРМЕ И RAM ======

  if (isModernPlatform && isDDR5 && lotsOfRam) {

    if (purpose.includes("Gaming")) {
      text += " Also strong for streaming/multitasking thanks to modern platform + high RAM.";
    }

    else if (purpose.includes("Workstation") || purpose.includes("Productivity")) {
      text += " Modern platform + DDR5 + 32GB+ RAM makes it excellent for productivity.";
    }

    else if (!highEnd) {
      purpose = "Premium Balanced Build";
      text = "Modern platform + DDR5 + 32GB+ RAM — strong for both gaming and productivity.";
      color = "lime";
    }
  }

  el.textContent = purpose;
  hint.textContent = text;
  hint.style.color = color;
}



function getBalance(cpuPerf, gpuPerf) {
  if (!cpuPerf || !gpuPerf) return { ratio: null, label: "unknown" };

  const ratio = gpuPerf / cpuPerf;

  // Настройки порогов (можешь потом чуть менять)
  const GPU_HEAVY = 1.55;   // GPU намного сильнее CPU
  const GPU_LIGHT = 1.15;   // GPU чуть сильнее CPU (норм для игр)
  const CPU_HEAVY = 0.65;   // CPU намного сильнее GPU
  const CPU_LIGHT = 0.85;   // CPU чуть сильнее GPU

  let label = "balanced";
  if (ratio >= GPU_HEAVY) label = "gpu_heavy";
  else if (ratio >= GPU_LIGHT) label = "gpu_light";
  else if (ratio <= CPU_HEAVY) label = "cpu_heavy";
  else if (ratio <= CPU_LIGHT) label = "cpu_light";

  return { ratio, label };
}




function generateSmartRecommendations() {
  const box = document.getElementById("smart-recommendations");
  if (!box) return;

  const cpu = selectedComponents.cpu;
  const gpu = selectedComponents.gpu;
  const ram = selectedComponents.ram;
  const mb  = selectedComponents.motherboard;
  const psu = selectedComponents.psu;

  box.innerHTML = "";

  if (!cpu || !gpu) return;

const cpuPerf = cpu.performance ?? 0;
const gpuPerf = gpu.performance ?? 0;

const gpuAdj = gpuPerf * GPU_SCALE_FOR_BALANCE;
const ratio = cpuPerf > 0 ? (gpuAdj / cpuPerf) : null;

  // Gaming balance
  if (ratio > 1.3) {
    box.innerHTML += `<div class="smart-warning">⚠ GPU much stronger than CPU. Consider upgrading CPU for maximum FPS.</div>`;
  } else if (ratio < 0.7) {
    box.innerHTML += `<div class="smart-warning">⚠ CPU much stronger than GPU. Consider upgrading GPU for gaming.</div>`;
  } else {
    box.innerHTML += `<div class="smart-good">✅ CPU and GPU are well balanced.</div>`;
  }

  // Platform future proof
  if (mb?.socket === "AM5" || mb?.socket === "LGA1700") {
    box.innerHTML += `<div class="smart-good">🔮 Modern platform supports future CPU upgrades.</div>`;
  } else {
    box.innerHTML += `<div class="smart-warning">⚠ Older platform may limit future upgrades.</div>`;
  }

  // RAM
  if (ram?.type === "DDR5") {
    box.innerHTML += `<div class="smart-info">⚡ DDR5 memory improves long-term performance.</div>`;
  }

  if (ram?.capacityGB >= 32) {
    box.innerHTML += `<div class="smart-good">🧠 32GB+ RAM is excellent for multitasking and content creation.</div>`;
  }

  // PSU headroom
  if (psu && gpu?.minPsuW) {
    if (psu.watt < gpu.minPsuW) {
      box.innerHTML += `<div class="smart-warning">⚠ PSU wattage may be insufficient for this GPU.</div>`;
    } else if (psu.watt >= gpu.minPsuW + 150) {
      box.innerHTML += `<div class="smart-info">⚡ PSU has good upgrade headroom for future GPUs.</div>`;
    }
  }
}






function saveBuild(type) {
  const buildData = {
    price: getTotalPrice(),
    performance: getPerformanceScore(),
    value: getValueScore(),
    power: getTotalPower(),
    upgrade: getUpgradeScore(),
    cpu: selectedComponents.cpu?.name || "-",
    gpu: selectedComponents.gpu?.name || "-"
  };

  if (type === 'A') {
    savedBuildA = buildData;
  } else {
    savedBuildB = buildData;
  }

  renderComparison();
}

function renderComparison() {
  const box = document.getElementById("compare-result");
  if (!box) return;

  if (!savedBuildA || !savedBuildB) {
    box.innerHTML = "Save both Build A and Build B to compare.";
    return;
  }
  const overallWinner = getOverallWinner(a, b);

box.innerHTML += `
  <hr>
  <div style="margin-top:10px; font-size:16px;">
    🏆 <strong>Overall Winner:</strong> ${overallWinner}
  </div>
`;


  let resultHTML = `
    <div><strong>Build A:</strong> ${savedBuildA.cpu} + ${savedBuildA.gpu}</div>
    <div><strong>Build B:</strong> ${savedBuildB.cpu} + ${savedBuildB.gpu}</div>
    <hr>

    <div>💰 Price: 
      A: $${savedBuildA.price} | 
      B: $${savedBuildB.price}
    </div>

    <div>⚡ Performance: 
      A: ${savedBuildA.performance} | 
      B: ${savedBuildB.performance}
    </div>

    <div>📊 Value (perf/$): 
      A: ${savedBuildA.value} | 
      B: ${savedBuildB.value}
    </div>

    <div>🔌 Power: 
      A: ${savedBuildA.power}W | 
      B: ${savedBuildB.power}W
    </div>

    <div>🔮 Upgrade Score: 
      A: ${savedBuildA.upgrade} | 
      B: ${savedBuildB.upgrade}
    </div>
  `;

  box.innerHTML = resultHTML;
}





function numFromText(text) {
  // достаём число из "$1234", "537W", "0.349" и т.д.
  const n = parseFloat(String(text).replace(",", ".").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function snapshotCurrentBuild() {
  const price = numFromText(document.getElementById("total-price")?.textContent);
  const perf  = numFromText(document.getElementById("performance-score")?.textContent);
  const value = numFromText(document.getElementById("value-score")?.textContent);
  const power = numFromText(document.getElementById("total-power")?.textContent);

  // если у тебя есть отдельный id для upgrade-score — он подтянется, если нет — будет 0 (и это норм)
  const upgrade = numFromText(document.getElementById("upgrade-score")?.textContent);

  return {
    price,
    performance: perf,
    value,
    power,
    upgrade,
    cpu: selectedComponents.cpu?.name || "-",
    gpu: selectedComponents.gpu?.name || "-",
    ram: selectedComponents.ram?.name || "-",
    mb: selectedComponents.motherboard?.name || "-",
    psu: selectedComponents.psu?.name || "-",
    ssd: selectedComponents.ssd?.name || "-"
  };
}

function saveBuild(type) {
  const data = snapshotCurrentBuild();

  if (type === "A") savedBuildA = data;
  else savedBuildB = data;

  renderComparison(type);
}

function renderComparison(lastSaved) {
  const box = document.getElementById("compare-result");
  if (!box) return;

  const a = savedBuildA;
  const b = savedBuildB;

  if (!a || !b) {
    box.innerHTML = `Saved Build ${lastSaved}. Now save the other build too.`;
    return;
  }

  const winner = (x, y, higherIsBetter = true) => {
    if (x === y) return "Tie";
    return higherIsBetter ? (x > y ? "A" : "B") : (x < y ? "A" : "B");
  };

  box.innerHTML = `
    <div><b>Build A:</b> ${a.cpu} + ${a.gpu}</div>
    <div><b>Build B:</b> ${b.cpu} + ${b.gpu}</div>
    <hr>

    <div>💰 Price: A $${a.price} | B $${b.price} → <b>Winner:</b> ${winner(a.price, b.price, false)}</div>
    <div>⚡ Performance: A ${a.performance} | B ${b.performance} → <b>Winner:</b> ${winner(a.performance, b.performance, true)}</div>
    <div>📊 Value (perf/$): A ${a.value} | B ${b.value} → <b>Winner:</b> ${winner(a.value, b.value, true)}</div>
    <div>🔌 Power: A ${a.power}W | B ${b.power}W</div>
    <div>🔮 Upgrade Score: A ${a.upgrade} | B ${b.upgrade}</div>

    <hr>
    <div><b>A parts:</b> RAM: ${a.ram} | MB: ${a.mb} | PSU: ${a.psu} | SSD: ${a.ssd}</div>
    <div><b>B parts:</b> RAM: ${b.ram} | MB: ${b.mb} | PSU: ${b.psu} | SSD: ${b.ssd}</div>
  `;
}


function getOverallWinner(a, b) {

  let scoreA = 0;
  let scoreB = 0;

  // Performance важнее всего
  if (a.performance > b.performance) scoreA += 2;
  else if (b.performance > a.performance) scoreB += 2;

  // Value
  if (a.value > b.value) scoreA += 1;
  else if (b.value > a.value) scoreB += 1;

  // Upgrade
  if (a.upgrade > b.upgrade) scoreA += 1;
  else if (b.upgrade > a.upgrade) scoreB += 1;

  // Цена (дешевле лучше)
  if (a.price < b.price) scoreA += 1;
  else if (b.price < a.price) scoreB += 1;

  if (scoreA > scoreB) {
    return "Build A (Best Overall Choice)";
  } else if (scoreB > scoreA) {
    return "Build B (Best Overall Choice)";
  } else {
    return "Tie – Both builds are equally strong.";
  }
}


