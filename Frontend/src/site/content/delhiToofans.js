/* Page content for /portfolio/delhi-toofans (from the design's portfolio/delhi-toofans/index.html). Edit the HTML here. */
const html = `
<div class="crumbbar">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/portfolio">Portfolio</a></li>
        <li aria-current="page">Delhi Toofans</li>
      </ol>
    </nav>
  </div>
</div>

<!-- ============================ VENTURE: HERO CARD ============================ -->
<section class="section venture-page" data-section="venture" aria-label="Delhi Toofans">
  <div class="container">
    <article class="venture venture--delhi" id="venture-delhi" data-venture="delhi" aria-labelledby="venture-delhi-name">
  <span class="venture__shape venture__shape--a" aria-hidden="true"></span><span class="venture__shape venture__shape--b" aria-hidden="true"></span><span class="venture__shape venture__shape--c" aria-hidden="true"></span>
  <span class="venture__ghost" aria-hidden="true">Delhi</span>
  <div class="venture__text">
    <div class="venture__index" aria-hidden="true" data-reveal>02</div>
    <h1 class="venture__name" id="venture-delhi-name"><span data-reveal="mask"><span>Delhi Toofans</span></span></h1>
    <p class="venture__award" data-reveal data-delay="1"><svg class="icon" aria-hidden="true"><use href="#i-trophy"/></svg><span>Award winners in every season since the 2024 debut</span></p>
    <ul class="venture__tags" data-reveal data-delay="1"><li>Volleyball</li><li>Prime Volleyball League</li><li>Resolute Sports</li></ul>
    <p class="venture__desc" data-reveal data-delay="2">Delhi Toofans bring a storm to the court in the Prime Volleyball League. More than a team, they are building a movement to raise the sport’s profile across India, nurturing homegrown talent and inspiring a new generation of athletes.</p>
    <ul class="venture__facts" data-reveal data-delay="3"><li>Prime Volleyball League finalists in the 2024 debut season</li><li>Homegrown talent pipeline</li><li>Teamwork, perseverance and excellence</li><li>Building India’s sports culture</li></ul>
    <div class="venture__cta" data-reveal data-delay="4">
      <a class="btn btn--white" href="https://delhitoofans.com/" target="_blank" rel="noopener" data-magnetic>Visit Delhi Toofans <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg></a>
      <a class="btn btn--ghost" href="/portfolio" data-magnetic>All ventures <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </div>
  <div class="venture__visual">
    <div class="venture__chip venture__chip--a" data-reveal="right" data-delay="3"><small>PVL 2024</small>Finalists</div>
    <div class="venture__logo" data-reveal="scale" data-delay="2" data-tilt><img src="/assets/img/dt-logo.webp" alt="Delhi Toofans logo" width="500" height="500"><span class="venture__logo-fallback">Delhi Toofans</span></div>
    <div class="venture__chip venture__chip--b" data-reveal="left" data-delay="5"><small>Owned by</small>Resolute Sports</div>
  </div>
  <span class="venture__veil" aria-hidden="true"></span>
</article>
  </div>
</section>

<!-- ============================ VENTURE: AT A GLANCE ============================ -->
<section class="section glance" aria-labelledby="glance-title">
  <div class="container">
    <div class="glance__head" data-reveal>
      <span class="eyebrow">At a glance</span>
      <h2 class="section-title" id="glance-title">Delhi Toofans at a glance</h2>
    </div>
    <dl class="glance__grid">
      <div class="glance__item" data-reveal data-delay="0"><dt>Sport</dt><dd>Volleyball</dd></div>
      <div class="glance__item" data-reveal data-delay="1"><dt>League</dt><dd>Prime Volleyball League</dd></div>
      <div class="glance__item" data-reveal data-delay="2"><dt>Owned by</dt><dd>Resolute Sports</dd></div>
      <div class="glance__item" data-reveal data-delay="3"><dt>Highlight</dt><dd>Prime Volleyball League finalists, 2024</dd></div>
    </dl>
  </div>
</section>

<!-- ============================ VENTURE: OTHER VENTURES ============================ -->
<section class="section section--tint" aria-labelledby="more-title">
  <div class="container">
    <div class="more-ventures__head" data-reveal>
      <span class="eyebrow">Resolute Group</span>
      <h2 class="section-title" id="more-title">More from the Group</h2>
    </div>
    <ul class="more-ventures__grid">
      <li><a class="more-card more-card--hdc" href="/portfolio/hair-drama-co" data-reveal data-delay="0"><span class="more-card__index" aria-hidden="true">01</span><b class="more-card__name">Hair Drama Co.</b><span class="more-card__meta">Fashion · Lifestyle</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>
      <li><a class="more-card more-card--hyderabad" href="/portfolio/hyderabad-toofans" data-reveal data-delay="1"><span class="more-card__index" aria-hidden="true">03</span><b class="more-card__name">Hyderabad Toofans (Men’s)</b><span class="more-card__meta">Men’s hockey · HIL</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>
      <li><a class="more-card more-card--hyderabad-women" href="/portfolio/hyderabad-toofans-womens" data-reveal data-delay="2"><span class="more-card__index" aria-hidden="true">04</span><b class="more-card__name">Hyderabad Toofans (Women’s)</b><span class="more-card__meta">Women’s hockey · HIL</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>
    </ul>
  </div>
</section>
<section class="section cta-band" aria-labelledby="cta-title">
  <span class="triangle cta-band__triangle" aria-hidden="true"></span>
  <div class="container">
    <div class="cta-band__inner">
      <div>
        <span class="eyebrow" data-reveal>Get in touch</span>
        <h2 class="cta-band__title" id="cta-title" data-reveal data-delay="1">Have an idea worth building?</h2>
        <p class="cta-band__text" data-reveal data-delay="2">Share your venture with us, or join a team of innovators making a difference.</p>
      </div>
      <div class="cta-band__actions" data-reveal data-delay="3">
        <a class="btn" href="/pitch" data-magnetic>Pitch us <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
        <a class="btn btn--ghost" href="/career" data-magnetic>Careers <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
      </div>
    </div>
  </div>
</section>
`;

export default html;
