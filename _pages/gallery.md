---
layout: page
permalink: /gallery/
title: Gallery
description: All simulations and visualizations are my own work. Please email me to request permission before reuse.
description_html: All simulations and visualizations are my own work. Please <a href="mailto:zimoliao@mail.ustc.edu.cn">email me</a> to request permission before reuse.
header_divider: true
nav: true
nav_order: 3
_styles: |
  .gallery-grid {
    display: grid;
    gap: 2.25rem;
  }

  .gallery-grid--paired {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .gallery-section + .gallery-section {
    border-top: 1px solid var(--global-divider-color);
    margin-top: 2.5rem;
    padding-top: 2rem;
  }

  .gallery-section-title {
    margin: 0 0 1.25rem;
  }

  .gallery-section-description {
    margin: -0.5rem 0 1.5rem;
    color: var(--global-gray-text-color) !important;
    line-height: 1.55;
    hyphens: auto;
    text-align: justify;
    text-align-last: left;
    text-justify: inter-word;
  }

  .gallery-item {
    margin: 0;
  }

  .gallery-media {
    overflow: hidden;
    border: 1px solid var(--global-divider-color);
    border-radius: 8px;
    background: var(--global-code-bg-color);
  }

  .gallery-media video {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 1;
    object-fit: contain;
    background: #ffffff;
  }

  .gallery-media--45x16 video {
    aspect-ratio: 45 / 16;
  }

  .gallery-media--square video {
    aspect-ratio: 1 / 1;
  }

  .gallery-media.gallery-media--natural video {
    aspect-ratio: auto;
    height: auto;
  }

  .gallery-caption {
    margin-top: 0.75rem;
    color: var(--global-gray-text-color) !important;
    font-family: inherit;
    line-height: 1.55;
    letter-spacing: 0;
    hyphens: auto;
    text-align: justify;
    text-align-last: left;
    text-justify: inter-word;
  }

  .gallery-caption mjx-container[jax="CHTML"],
  .gallery-section-description mjx-container[jax="CHTML"] {
    margin: 0 0.03em;
    font-size: 1em !important;
  }

  .gallery-caption-label {
    color: inherit;
    font-weight: 500;
  }

  .gallery-caption .math,
  .gallery-section-description .math {
    color: inherit;
  }

  .gallery-caption a em,
  .gallery-caption a strong,
  .gallery-section-description a em,
  .gallery-section-description a strong {
    color: inherit;
  }

  @media (max-width: 767.98px) {
    .gallery-grid--paired {
      grid-template-columns: 1fr;
      gap: 2.25rem;
    }

    .gallery-caption,
    .gallery-section-description {
      hyphens: none;
      text-align: left;
      text-align-last: auto;
    }
  }
---

<section class="gallery-section" aria-labelledby="gallery-virga">
  <h2 id="gallery-virga" class="gallery-section-title type-section-title">Virga beneath marine stratocumulus</h2>
  <p class="gallery-section-description type-body">
    Drizzle falls from a layer of marine <a href="https://cloudatlas.wmo.int/en/stratocumulus-sc.html">stratocumulus</a> into drier air and evaporates before reaching the surface.
    The faint streaks hanging beneath the cloud are known as <a href="https://cloudatlas.wmo.int/en/clouds-supplementary-features-virga.html">virga</a>.
  </p>
  <div class="gallery-grid gallery-grid--paired">
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--natural">
        <video width="1000" height="1440" controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/virga-cloud.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Cloud and virga.</span> Volume renderings viewed from the side (top) and looking up from the ground (bottom).
      </figcaption>
    </figure>
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--natural">
        <video width="1000" height="1440" controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/virga-drops.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Droplet motion.</span> Droplets are colored by radius (top) and vertical velocity (bottom). Red indicates downward motion and blue upward motion.
      </figcaption>
    </figure>
  </div>
  <p class="gallery-caption type-body">
    <span class="gallery-caption-label">Simulation details.</span> The super-droplet method models condensation, evaporation and collision–coalescence in a three-dimensional simulation of marine stratocumulus.
    The <span class="math">\(1600\,\mathrm{m} \times 576\,\mathrm{m} \times 1152\,\mathrm{m}\)</span> domain is discretized on a
    <span class="math">\(160 \times 64 \times 144\)</span> grid. Both animations show <span class="math">\(20\,\mathrm{min}\)</span> of cloud evolution, starting with
    <span class="math">\(13\,369\,344\)</span> super-droplets.
  </p>
</section>

<section class="gallery-section" aria-labelledby="gallery-barchan">
  <h2 id="gallery-barchan" class="gallery-section-title type-section-title">Formation of a subaqueous barchan dune</h2>
  <p class="gallery-section-description type-body">
    An initially conical pile of glass beads settles in still water. Water flowing from left to right reshapes the pile into a crescent-shaped
    <a href="https://en.wikipedia.org/wiki/Barchan">barchan dune</a> with two horns pointing downstream.
    For a qualitative comparison, see <a href="https://arxiv.org/pdf/1712.07162#page=2">Fig. 2(a)</a> in
    <a href="https://doi.org/10.1103/PhysRevE.96.062906">Alvarez and Franklin, <em>Phys. Rev. E</em> <strong>96</strong>, 062906 (2017)</a>.
  </p>
  <div class="gallery-grid gallery-grid--paired">
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--natural">
        <video width="960" height="1440" controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/barchan-top.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Top view.</span> From top to bottom, the panels show the grains, their speed and their height above the bed.
      </figcaption>
    </figure>
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--natural">
        <video width="960" height="1440" controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/barchan-oblique.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Oblique view (slow motion).</span> Flow pathlines, particle speed and vortices identified by the
        <span class="math">\(Q\)</span>-criterion and colored by streamwise velocity.
      </figcaption>
    </figure>
  </div>
  <p class="gallery-caption type-body">
    <span class="gallery-caption-label">Simulation details.</span> The simulation uses two-way coupling between the water flow and a soft-sphere discrete element model of the grains, including friction and rolling resistance.
    A total of <span class="math">\(63\,309\)</span> glass beads, <span class="math">\(0.4\)</span>–<span class="math">\(0.6\,\mathrm{mm}\)</span> in diameter, move over a bed of <span class="math">\(76\,800\)</span> fixed beads.
    The mean flow speed reaches <span class="math">\(0.294\,\mathrm{m/s}\)</span>.
    The <span class="math">\(160\,\mathrm{mm} \times 120\,\mathrm{mm} \times 25\,\mathrm{mm}\)</span> domain is discretized on a
    <span class="math">\(320 \times 300 \times 80\)</span> grid.
  </p>
</section>

<section class="gallery-section" aria-labelledby="gallery-volcano">
  <h2 id="gallery-volcano" class="gallery-section-title type-section-title">Volcanic eruption plume</h2>
  <p class="gallery-section-description type-body">
    Hot water vapor and volcanic ash rise through a windless, stratified atmosphere in an
    <a href="https://volcanoes.usgs.gov/volcanic_ash/glossary/eruption_column.html">eruption column</a> that spreads out at high altitude to form an umbrella cloud.
    This idealized simulation is based on the <a href="https://www.usgs.gov/media/images/giant-ash-cloud-eruption-mount-pinatubo-1991">1991 eruption of Mount Pinatubo</a>
    in the Philippines, with the setup adapted from
    <a href="https://doi.org/10.1016/j.jvolgeores.2016.01.017">Costa et al., <em>J. Volcanol. Geotherm. Res.</em> <strong>326</strong>, 2–25 (2016)</a>.
  </p>
  <div class="gallery-grid">
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--natural">
        <video width="1600" height="1200" controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/volcanic-ash-cloud.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Volcanic ash cloud (volume rendering).</span> The camera is at ground level, <span class="math">\(30\,\mathrm{km}\)</span> from the vent, and points <span class="math">\(30^\circ\)</span> above the horizon.
      </figcaption>
    </figure>

    <figure class="gallery-item">
      <div class="gallery-media gallery-media--natural">
        <video width="2400" height="960" controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/volcanic-eruption-plume.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Side view.</span> The upper panels show the ash as a volume rendering (left) and as Lagrangian particles (right).
        The lower panels show gas temperature (left) and water vapor mass fraction (right).
      </figcaption>
    </figure>

  </div>
  <p class="gallery-caption type-body">
    <span class="gallery-caption-label">Simulation details.</span> The Euler–Lagrange simulation solves the compressible Navier–Stokes equations for a multicomponent gas
    and the equations of particle motion and heat transfer, with two-way coupling of momentum and heat.
    The <span class="math">\(144\,\mathrm{km} \times 144\,\mathrm{km} \times 60\,\mathrm{km}\)</span> domain is discretized on a nonuniform <span class="math">\(160 \times 160 \times 128\)</span> grid.
    Simulating <span class="math">\(20\,\mathrm{min}\)</span> of continuous eruption took about <span class="math">\(11\,\mathrm{h}\)</span> on a single NVIDIA RTX 5070 Ti.
  </p>
</section>

<section class="gallery-section" aria-labelledby="gallery-2d-hit">
  <h2 id="gallery-2d-hit" class="gallery-section-title type-section-title">Two-dimensional homogeneous isotropic turbulence (HIT)</h2>
  <p class="gallery-section-description type-body">
    Vorticity evolution in a doubly periodic square domain, simulated on a <span class="math">\(1024^2\)</span> grid.
  </p>
  <div class="gallery-grid gallery-grid--paired">
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--square">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/hit-decaying-2d-vorticity-1024.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Decaying HIT.</span> Freely decaying turbulence after the forcing is switched off.
        You can see similar swirling patterns when you stir your morning coffee!
      </figcaption>
    </figure>

    <figure class="gallery-item">
      <div class="gallery-media gallery-media--square">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/hit-forced-2d-vorticity-1024.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Forced HIT.</span> Turbulence sustained by continuous energy input from random forcing.
      </figcaption>
    </figure>

  </div>
</section>

<section class="gallery-section" aria-labelledby="gallery-cohesive-clusters">
  <h2 id="gallery-cohesive-clusters" class="gallery-section-title type-section-title">Cohesive particle clusters in HIT</h2>
  <p class="gallery-section-description type-body">
    Breakup of cohesive particle clusters in homogeneous isotropic turbulence, reproducing the simulation in
    <a href="https://doi.org/10.1017/jfm.2020.1020"><em>J. Fluid Mech.</em> <strong>911</strong>, A10 (2021)</a>.
    The same simulation is shown at two scales, with and without volume renderings of vorticity magnitude.
  </p>
  <div class="gallery-grid gallery-grid--paired">
    <figure class="gallery-item">
      <div class="gallery-media gallery-media--square">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/hit-cohesive-cluster-breakup-2mm.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Close-up with vorticity.</span>
      </figcaption>
    </figure>

    <figure class="gallery-item">
      <div class="gallery-media gallery-media--square">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/hit-cohesive-cluster-breakup-8mm.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Full domain with vorticity.</span>
      </figcaption>
    </figure>

    <figure class="gallery-item">
      <div class="gallery-media gallery-media--square">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/hit-cohesive-cluster-particles-only-2mm.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Close-up, particles only.</span>
      </figcaption>
    </figure>

    <figure class="gallery-item">
      <div class="gallery-media gallery-media--square">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/hit-cohesive-cluster-particles-only-8mm.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        <span class="gallery-caption-label">Full domain, particles only.</span>
      </figcaption>
    </figure>

  </div>
</section>

<section class="gallery-section" aria-labelledby="gallery-channel-flow">
  <h2 id="gallery-channel-flow" class="gallery-section-title type-section-title">Turbulent channel flows</h2>
  <div class="gallery-grid">
    <figure class="gallery-item">
      <div class="gallery-media">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source src="{{ '/assets/video/gallery/sp-vorticity-mag-white-ppt-under30mb.mp4' | relative_url }}" type="video/mp4">
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        Volume rendering of vorticity magnitude in incompressible turbulent channel flow at
        <span class="math">\(Re_b = 5150\)</span> (corresponding to <span class="math">\(Re_\tau \approx 300\)</span>). The computational domain is
        <span class="math">\(4\pi h \times 2h \times 2\pi h\)</span>, where <span class="math">\(h\)</span> is the channel
        half-height. Visualization rendered in ParaView.
      </figcaption>
    </figure>

    <figure class="gallery-item">
      <div class="gallery-media gallery-media--45x16">
        <video controls autoplay muted loop playsinline preload="metadata">
          <source
            src="{{ '/assets/video/gallery/ptcl-flow-lowUf-colorbyVp-3dview-3600x1280-web.mp4' | relative_url }}"
            type="video/mp4"
          >
        </video>
      </div>
      <figcaption class="gallery-caption type-body">
        Volume rendering of vorticity magnitude in four-way coupled particle-laden turbulent channel flow at
        <span class="math">\(Re_b = 5150\)</span> and <span class="math">\(St^+ = 100\)</span>, a regime of pronounced drag reduction
        and turbulence attenuation. Only particles in low-speed fluid regions are shown, colored by their wall-normal velocity
        (<span class="math">\(v_p > 0\)</span>, red; <span class="math">\(v_p < 0\)</span>, blue), revealing the lift-up of particle
        streaks clustered in these regions. See <a href="https://doi.org/10.1017/jfm.2025.10340"><em>J. Fluid Mech.</em>
        <strong>1015</strong>, A55 (2025)</a> for the physical analysis. Visualization rendered in ParaView.
      </figcaption>
    </figure>

  </div>
</section>
