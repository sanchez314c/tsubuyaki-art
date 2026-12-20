# つぶやきProcessing — Desktop Scene Gallery

Each scene is a standalone HTML file rendered as a transparent Electron desktop widget.

## Launch Command

```bash
cd ~/Desktop/tsubuyaki-art && npx electron . [scene].html
```

---

### 1. Parametric Rose — `index.html`

```bash
npx electron . index.html
```

Original tsubuyaki tweet code. 20,000-point parametric 3D rose with 9-fold petal symmetry. Breathes and rotates. White point cloud on transparent background.

**Source equation:**

```
a=(y,o=mag(k=cos(y*9)*(y<5?sin(t/8+y)*35:11),e=y/8-13)/6)=>point((q=k*y/19+49+k*sin(y)*sin(o*2-e/5-t))*sin(c=o/3-e/5-t/8+i%4*8)-79*cos(c/3)+250,250+(q+70)*cos(c))
```

---

### 2. 4D Hypercube (Tesseract) — `hypercube.html`

```bash
npx electron . hypercube.html
```

16 vertices, 32 edges of a tesseract rotating in 4D space. Dual rotation in XW, YZ, and XY planes. Perspective projected with depth-based alpha and glow. Blue-white wireframe aesthetic.

---

### 3. Black Hole Accretion Disk — `blackhole.html`

```bash
npx electron . blackhole.html
```

Grok-style black hole with 18,000-particle accretion disk. Keplerian orbital velocities, gravitational lensing for back-side particles, relativistic beaming (approaching side brighter), photon ring glow near event horizon. Hot inner edge (white-blue) fading to cooler outer (orange). Event horizon shadow masks the center.

---

### 4. Penrose Impossible Staircase — `penrose.html`

```bash
npx electron . penrose.html
```

The eternal ascent. 40-step impossible staircase (4 flights of 10) in isometric projection. Each step rendered as a scattered point-cloud surface with visible risers and edges. 60 glowing walker particles perpetually climb the stairs — they never reach the top because the top IS the bottom. Height correction distributed evenly across all steps to maintain the illusion. Blue-white ethereal aesthetic with pulsing walker cores.

---

### 5. Aurora Borealis — `aurora.html`

```bash
npx electron . aurora.html
```

Northern lights — 5 layered curtains of 4,000 particles each (20,000 total). Particles distributed along magnetic field lines with triple-wave undulation driven by sin + Perlin noise. Height-mapped color: blue-green base → bright green core → purple/magenta/violet crown. Noise-driven shimmer, vertical streaking along field lines, occasional bright sparks. Front curtains brighter with more amplitude, back curtains subtler for parallax depth.

---

### 6. Ouroboros — `ouroboros.html`

```bash
npx electron . ouroboros.html
```

The eternal serpent devouring its own tail. 16,000-point body with scale patterning, emerald/jade coloring with golden belly highlights. Jaws open around the tail tip with breathing motion. Slit-pupil eyes with glint. 200 flowing energy particles spiral along the body toward the mouth. Dissolution sparks where tail enters jaw. The whole serpent slowly rotates and undulates with triple-frequency sine waves. Top-lit with shadow side darkening.

---

### 7. Water Flowing — `waterflow.html`

```bash
npx electron . waterflow.html
```

Dual-stream luminous fluid inspired by anbello.eth. 2,400 particles (1,200 cyan + 1,200 gold) following a curl noise flow field — divergence-free velocity from the curl of 3D Perlin noise creates natural vortex/swirl patterns. Each particle leaves a 12-frame fading trail rendered as glowing line segments. Additive blending where streams overlap produces white merge zones. Particles have life cycles with fade-in/fade-out, gentle circular attractor keeps them centered. Central convergence glow pulses rhythmically.
