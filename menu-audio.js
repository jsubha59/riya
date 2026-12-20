<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>A Little Something</title>

<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="wish.css">
<link rel="stylesheet" href="balloon.css">
</head>

<body>

<div class="intro-background" id="introBackground" aria-hidden="true">
  <video id="introVideo" autoplay muted loop playsinline preload="auto">
    <source src="assets/videos/intro-background.mp4" type="video/mp4">
  </video>
</div>

<main>

<!-- INTRO SCREEN -->

<section class="intro" id="intro">

  <!-- <img class="intro-mountain" src="mountain.png" alt=""> -->

  <div class="eyebrow">
    A THOUGHT, TURNED INTO PIXELS.
  </div>

  <h1>
    <span class="intro-heading-line">For the girl who finds life in</span>
    <span class="intro-script">mountains.<svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 13 C70 4, 176 3, 295 9" /></svg></span>
  </h1>

  <p class="sub">
    Just a little something from a corner of my heart.
  </p>

  <button id="begin" disabled>
    Let's begin &rarr;
  </button>

  <p class="portrait-status" id="portraitStatus" role="status">Loading portrait...</p>

</section>


<!-- MENU -->

<section class="menu" id="menu" hidden>

  <div class="menu-options">
    <img class="menu-image" src="assets/images/birthday-selection-portrait.jpg" width="941" height="1672" alt="Let the Celebration Begin! A little birthday surprise, with four things waiting just for you.">
    <button class="menu-sound" id="menuSound" type="button" aria-label="Mute selection music" aria-pressed="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z"></path>
        <path class="menu-sound-on" d="M16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"></path>
        <path class="menu-sound-off" d="m16 9 5 6m0-6-5 6"></path>
      </svg>
    </button>
    <p class="menu-sound-status" id="menuSoundStatus" role="status" aria-live="polite"></p>
    <div class="menu-atmosphere" aria-hidden="true">
      <div class="menu-ambient"></div>
      <i class="menu-light" style="--x: 18%; --y: 2%; --delay: -2s"></i>
      <i class="menu-light" style="--x: 31%; --y: 7%; --delay: -5s"></i>
      <i class="menu-light" style="--x: 68%; --y: 6%; --delay: -1s"></i>
      <i class="menu-light" style="--x: 84%; --y: 3%; --delay: -4s"></i>
      <i class="menu-snow" style="--x: 7%; --size: 3px; --duration: 17s; --delay: -2s; --drift: 18px"></i>
      <i class="menu-snow" style="--x: 19%; --size: 4px; --duration: 22s; --delay: -12s; --drift: -15px"></i>
      <i class="menu-snow" style="--x: 32%; --size: 2px; --duration: 19s; --delay: -7s; --drift: 12px"></i>
      <i class="menu-snow" style="--x: 44%; --size: 3px; --duration: 24s; --delay: -18s; --drift: -14px"></i>
      <i class="menu-snow" style="--x: 58%; --size: 2px; --duration: 20s; --delay: -4s; --drift: 16px"></i>
      <i class="menu-snow" style="--x: 72%; --size: 4px; --duration: 25s; --delay: -15s; --drift: -20px"></i>
      <i class="menu-snow" style="--x: 83%; --size: 3px; --duration: 18s; --delay: -9s; --drift: 13px"></i>
      <i class="menu-snow" style="--x: 93%; --size: 2px; --duration: 21s; --delay: -1s; --drift: -15px"></i>
      <i class="menu-mote" style="--x: 14%; --y: 38%; --delay: -1s; --duration: 8s"></i>
      <i class="menu-mote" style="--x: 86%; --y: 32%; --delay: -4s; --duration: 10s"></i>
      <i class="menu-mote" style="--x: 48%; --y: 55%; --delay: -6s; --duration: 9s"></i>
      <i class="menu-mote" style="--x: 12%; --y: 74%; --delay: -2s; --duration: 11s"></i>
      <i class="menu-mote" style="--x: 82%; --y: 78%; --delay: -7s; --duration: 9s"></i>
      <i class="menu-petal" style="--x: 7%; --delay: -2s; --duration: 17s; --drift: 30px; --size: 8px; --spin: 4s"></i>
      <i class="menu-petal" style="--x: 17%; --delay: -9s; --duration: 21s; --drift: -20px; --size: 10px; --spin: 5s"></i>
      <i class="menu-petal" style="--x: 28%; --delay: -15s; --duration: 19s; --drift: 24px; --size: 7px; --spin: 3.8s"></i>
      <i class="menu-petal" style="--x: 37%; --delay: -5s; --duration: 23s; --drift: -28px; --size: 9px; --spin: 5.2s"></i>
      <i class="menu-petal" style="--x: 47%; --delay: -13s; --duration: 18s; --drift: 18px; --size: 7px; --spin: 4.5s"></i>
      <i class="menu-petal" style="--x: 56%; --delay: -3s; --duration: 22s; --drift: -24px; --size: 10px; --spin: 4.2s"></i>
      <i class="menu-petal" style="--x: 66%; --delay: -16s; --duration: 20s; --drift: 28px; --size: 8px; --spin: 5.5s"></i>
      <i class="menu-petal" style="--x: 76%; --delay: -8s; --duration: 24s; --drift: -20px; --size: 9px; --spin: 4.7s"></i>
      <i class="menu-petal" style="--x: 86%; --delay: -12s; --duration: 19s; --drift: -25px; --size: 7px; --spin: 3.6s"></i>
      <i class="menu-petal" style="--x: 94%; --delay: -18s; --duration: 22s; --drift: -30px; --size: 9px; --spin: 5s"></i>
      <div class="menu-sparkles"></div>
    </div>
    <div id="menuGreeting" class="menu-greeting" role="status" aria-live="polite" hidden>Pick one</div>
    <button id="popBalloon" class="envelope-option" type="button" aria-label="Pop the Balloons"></button>
    <button id="makeWish" class="envelope-option" type="button" aria-label="Make a Wish"></button>
    <button id="smallGift" class="envelope-option" type="button" aria-label="A Small Gift"></button>
    <button id="openNote" class="envelope-option" type="button" aria-label="A Note"></button>
    <button id="backHome" class="home-hotspot" type="button" aria-label="Back to Homepage"></button>
  </div>

  <audio id="menuAudio" src="assets/audio/option-bgm.mp3" preload="none" loop></audio>

</section>


<!-- POP THE BALLOON -->

<section class="balloon-view" id="balloonView" aria-labelledby="balloonHeading" hidden>
  <div class="balloon-sky" aria-hidden="true">
    <div class="balloon-stars"></div>
    <div class="balloon-shooting-star"></div>
    <div class="balloon-motes"><i></i><i></i><i></i><i></i></div>
  </div>
  <header class="balloon-header">
    <h1 id="balloonHeading">Little things that make you, YOU</h1>
    <p class="balloon-progress" id="balloonProgress">Some words, a few surprises, and a little reminder of how wonderfully you are you.
 </p>
  </header>
  <div class="balloon-field-scroll" id="balloonFieldScroll" aria-label="Balloon bouquet">
    <div class="balloon-frame" id="balloonFrame">
      <div class="balloon-field" id="balloonField"></div>
    </div>
  </div>
  <p class="balloon-scroll-hint" id="balloonScrollHint" hidden>Scroll to explore the sky</p>
  <p class="balloon-announcement" id="balloonAnnouncement" aria-live="polite" aria-atomic="true"></p>
  <div class="controls balloon-controls">
    <button id="balloonRestart">Restart</button>
    <button id="balloonBack">Back</button>
    <button id="balloonNext">Next &rarr;</button>
  </div>
</section>


<!-- MAKE A WISH -->

<section class="wish-view" id="wishView" hidden>

  <div class="eyebrow">
    <span>MAKE A WISH</span>
    <button class="w-sound" id="wishSound" type="button" aria-label="Mute background music" aria-pressed="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z"></path>
        <path class="w-sound-on" d="M16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"></path>
        <path class="w-sound-off" d="m16 9 5 6m0-6-5 6"></path>
      </svg>
    </button>
  </div>

  <div class="w-stage" id="wishScene">

    <canvas class="w-sky" id="wishSky" aria-hidden="true"></canvas>
    <div class="w-confetti" id="wishConfetti" aria-hidden="true"></div>

    <div class="w-bubble" id="wishBubble" aria-live="polite"><span id="wishBubbleText"></span></div>

    <svg class="w-svg" id="wishSvg" viewBox="0 -44 400 404" role="img" aria-label="A little white kitten climbs onto a table beside a birthday cake with one candle">
      <defs>
        <linearGradient id="wTableTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7a4c2c"/>
          <stop offset="1" stop-color="#94603a"/>
        </linearGradient>
        <linearGradient id="wTableFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5b371f"/>
          <stop offset="1" stop-color="#25160c"/>
        </linearGradient>
        <radialGradient id="wGlow">
          <stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/>
          <stop offset=".45" stop-color="#ffb35c" stop-opacity=".16"/>
          <stop offset="1" stop-color="#ffb35c" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="wTableGlow">
          <stop offset="0" stop-color="#ffc277" stop-opacity=".5"/>
          <stop offset="1" stop-color="#ffc277" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="wFlame" cx="50%" cy="72%" r="62%">
          <stop offset="0" stop-color="#fffdf1"/>
          <stop offset=".38" stop-color="#ffe39a"/>
          <stop offset=".75" stop-color="#ffab45"/>
          <stop offset="1" stop-color="#f0742a"/>
        </radialGradient>
        <linearGradient id="wTierPink" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#e5afb8"/>
          <stop offset=".22" stop-color="#f6cfd4"/>
          <stop offset=".5" stop-color="#fde7e7"/>
          <stop offset=".8" stop-color="#f7d3d7"/>
          <stop offset="1" stop-color="#e0a7b0"/>
        </linearGradient>
        <linearGradient id="wTierCream" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#e8d1b5"/>
          <stop offset=".25" stop-color="#fbf0e1"/>
          <stop offset=".5" stop-color="#fffaf3"/>
          <stop offset=".8" stop-color="#f8e9d5"/>
          <stop offset="1" stop-color="#e1c7a6"/>
        </linearGradient>
        <linearGradient id="wTierShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".5" stop-color="#5a2e24" stop-opacity="0"/>
          <stop offset="1" stop-color="#5a2e24" stop-opacity=".18"/>
        </linearGradient>
        <radialGradient id="wTopCream" cx=".45" cy=".4" r=".7">
          <stop offset="0" stop-color="#fffdf8"/>
          <stop offset=".7" stop-color="#fff5e8"/>
          <stop offset="1" stop-color="#f1dfc6"/>
        </radialGradient>
        <radialGradient id="wCakeShadow">
          <stop offset="0" stop-color="#000" stop-opacity=".55"/>
          <stop offset=".6" stop-color="#000" stop-opacity=".22"/>
          <stop offset="1" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="wCakeLight" gradientUnits="userSpaceOnUse" cx="270" cy="128" r="118">
          <stop offset="0" stop-color="#ffc677" stop-opacity=".55"/>
          <stop offset=".45" stop-color="#ffc677" stop-opacity=".2"/>
          <stop offset="1" stop-color="#ffc677" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="wBerry" cx=".4" cy=".35" r=".75">
          <stop offset="0" stop-color="#ff8d97"/>
          <stop offset=".55" stop-color="#e9465a"/>
          <stop offset="1" stop-color="#b5283b"/>
        </radialGradient>
        <linearGradient id="wCandle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#efd6cc"/>
          <stop offset=".35" stop-color="#fffaf5"/>
          <stop offset=".7" stop-color="#fff2ea"/>
          <stop offset="1" stop-color="#e6c1b9"/>
        </linearGradient>
        <radialGradient id="wHalo">
          <stop offset="0" stop-color="#ffe2a0" stop-opacity=".4"/>
          <stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="wLegShade" gradientUnits="userSpaceOnUse" x1="87" y1="0" x2="113" y2="0">
          <stop offset="0" stop-color="#e9d8d1"/>
          <stop offset=".3" stop-color="#fffdfb"/>
          <stop offset=".72" stop-color="#fffdfb"/>
          <stop offset="1" stop-color="#eddfd9"/>
        </linearGradient>
        <radialGradient id="wMoonGlow">
          <stop offset="0" stop-color="#f6ecd2" stop-opacity=".2"/>
          <stop offset="1" stop-color="#f6ecd2" stop-opacity="0"/>
        </radialGradient>
        <mask id="wMoonMask">
          <circle cx="328" cy="-8" r="11" fill="#fff"/>
          <circle cx="333.5" cy="-12" r="9.6" fill="#000"/>
        </mask>
        <linearGradient id="wPlate" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#d9d3cc"/>
          <stop offset=".5" stop-color="#fbf8f4"/>
          <stop offset="1" stop-color="#e9ded0"/>
        </linearGradient>
        <radialGradient id="wHeadShade" cx="44%" cy="34%" r="72%">
          <stop offset=".58" stop-color="#fffdfb"/>
          <stop offset="1" stop-color="#efe0da"/>
        </radialGradient>
        <linearGradient id="wWarm" x1="0" y1="0" x2="1" y2="0">
          <stop offset=".35" stop-color="#ffb866" stop-opacity="0"/>
          <stop offset="1" stop-color="#ffb866" stop-opacity=".3"/>
        </linearGradient>
        <radialGradient id="wIris" cx="50%" cy="72%" r="70%">
          <stop offset="0" stop-color="#d79443"/>
          <stop offset=".55" stop-color="#7a4320"/>
          <stop offset="1" stop-color="#2e1a10"/>
        </radialGradient>
        <radialGradient id="wBodyShade" cx="42%" cy="28%" r="80%">
          <stop offset=".55" stop-color="#fffdfb"/>
          <stop offset="1" stop-color="#ecdcd5"/>
        </radialGradient>
        <radialGradient id="wCheek">
          <stop offset="0" stop-color="#f59aab" stop-opacity=".95"/>
          <stop offset=".6" stop-color="#f7a9b6" stop-opacity=".6"/>
          <stop offset="1" stop-color="#f7a9b6" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="wKitClip">
          <rect x="0" y="-80" width="400" height="336"/>
        </clipPath>
        <clipPath id="wFrontClip">
          <rect x="0" y="256" width="400" height="120"/>
        </clipPath>
      </defs>

      <!-- crescent moon -->
      <g class="w-moon">
        <circle cx="328" cy="-8" r="34" fill="url(#wMoonGlow)"/>
        <circle cx="328" cy="-8" r="11" fill="#f4e9cf" mask="url(#wMoonMask)"/>
      </g>

      <!-- candle glow in the air -->
      <circle class="w-glow" cx="270" cy="98" r="124" fill="url(#wGlow)"/>

      <!-- TABLE -->
      <g class="w-table">
        <rect x="0" y="256" width="400" height="22" fill="url(#wTableTop)"/>
        <g stroke="#5c3a22" stroke-linecap="round" fill="none" opacity=".45">
          <path d="M0 262 C80 260 150 264 230 261 S350 263 400 261" stroke-width=".9"/>
          <path d="M0 270 C90 272 170 268 250 271 S360 268 400 270" stroke-width=".7"/>
        </g>
        <ellipse class="w-table-glow" cx="270" cy="267" rx="160" ry="22" fill="url(#wTableGlow)"/>
        <rect x="0" y="277" width="400" height="7" fill="#a36d44"/>
        <rect x="0" y="277" width="400" height="1.4" fill="#c38b5c" opacity=".7"/>
        <rect x="0" y="284" width="400" height="76" fill="url(#wTableFront)"/>
        <g stroke="#1d1109" fill="none" opacity=".5" stroke-linecap="round">
          <path d="M0 300 C70 298 140 304 220 300 S340 304 400 299" stroke-width="1"/>
          <path d="M0 318 C60 322 160 314 240 319 S350 314 400 318" stroke-width=".8"/>
          <path d="M30 336 C100 333 170 340 260 335 S360 340 400 336" stroke-width=".8"/>
          <path d="M120 296 C150 304 150 312 124 318" stroke-width=".7"/>
        </g>
        <rect x="0" y="284" width="400" height="10" fill="#000" opacity=".22"/>
      </g>

      <!-- CAKE -->
      <g class="w-cake">
        <g transform="translate(272 274) scale(1.08) translate(-272 -274)">
        <ellipse cx="270" cy="277" rx="96" ry="10" fill="url(#wCakeShadow)"/>
        <!-- stand -->
        <path d="M250 263 C254 268 256 272 254 276 L286 276 C284 272 286 268 290 263 Z" fill="url(#wPlate)" stroke="#6b4636" stroke-width="1.5" stroke-linejoin="round"/>
        <ellipse cx="270" cy="276" rx="22" ry="3.6" fill="#ddd2c4" stroke="#6b4636" stroke-width="1.4"/>
        <ellipse cx="270" cy="260" rx="76" ry="9" fill="url(#wPlate)" stroke="#6b4636" stroke-width="1.7"/>
        <path d="M200 261.5 C230 268 310 268 340 261.5" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>

        <!-- bottom tier: blush buttercream with cream drips -->
        <path d="M212 212 L212 252 A58 8 0 0 0 328 252 L328 212 Z" fill="url(#wTierPink)" stroke="#6b4636" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M212 212 L212 252 A58 8 0 0 0 328 252 L328 212 Z" fill="url(#wTierShade)"/>
        <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".45"><path d="M220 226 V248" stroke-width="2.2"/><path d="M225 230 V244" stroke-width="1"/></g>
        <g fill="#9cc08c" stroke="#5f8a55" stroke-width=".5"><path d="M236 244 q4 -4.5 9 -1 q-4 4 -9 1 z"/><path d="M228 247 q-4 -4.5 -9 -1 q4 4 9 1 z"/><path d="M277 247 q4 -4.5 9 -1 q-4 4 -9 1 z"/><path d="M263 247 q-4 -4.5 -9 -1 q4 4 9 1 z"/><path d="M312 244 q-4 -4.5 -9 -1 q4 4 9 1 z"/><path d="M320 247 q4 -4.5 9 -1 q-4 4 -9 1 z"/></g>
        <g fill="#fffaf5" stroke="#c98d93" stroke-width=".6"><circle cx="232" cy="238.7" r="2.7"/><circle cx="235.1" cy="241" r="2.7"/><circle cx="233.9" cy="244.7" r="2.7"/><circle cx="230.1" cy="244.7" r="2.7"/><circle cx="228.9" cy="241" r="2.7"/></g><circle cx="232" cy="242" r="1.7" fill="#f4c35a"/>
        <g fill="#fffaf5" stroke="#c98d93" stroke-width=".6"><circle cx="270" cy="239.2" r="3.1"/><circle cx="273.6" cy="241.8" r="3.1"/><circle cx="272.2" cy="246.1" r="3.1"/><circle cx="267.8" cy="246.1" r="3.1"/><circle cx="266.4" cy="241.8" r="3.1"/></g><circle cx="270" cy="243" r="2" fill="#f4c35a"/>
        <g fill="#fffaf5" stroke="#c98d93" stroke-width=".6"><circle cx="308" cy="238.7" r="2.7"/><circle cx="311.1" cy="241" r="2.7"/><circle cx="309.9" cy="244.7" r="2.7"/><circle cx="306.1" cy="244.7" r="2.7"/><circle cx="304.9" cy="241" r="2.7"/></g><circle cx="308" cy="242" r="1.7" fill="#f4c35a"/>
        <g fill="#fff" opacity=".9"><circle cx="250" cy="246" r="1.3"/><circle cx="290" cy="246" r="1.3"/><circle cx="220" cy="236" r="1"/><circle cx="320" cy="236" r="1"/></g>
        <path d="M212 212 L212 215.7 Q213.8 218 215.7 217.7 L215.7 224.5 A3.3 3.3 0 0 0 222.3 224.5 L222.3 219.6 Q225 221.4 227.7 220.7 L227.7 234.9 A3.3 3.3 0 0 0 234.3 234.9 L234.3 221.6 Q237.5 223.2 240.7 222.3 L240.7 229.2 A3.3 3.3 0 0 0 247.3 229.2 L247.3 222.8 Q250.5 224.2 253.7 223.1 L253.7 240 A3.3 3.3 0 0 0 260.3 240 L260.3 223.4 Q263.5 224.6 266.7 223.5 L266.7 228.2 A3.3 3.3 0 0 0 273.3 228.2 L273.3 223.5 Q276.5 224.6 279.7 223.4 L279.7 239 A3.3 3.3 0 0 0 286.3 239 L286.3 223.1 Q289.5 224.2 292.7 222.8 L292.7 230.2 A3.3 3.3 0 0 0 299.3 230.2 L299.3 222.3 Q302.5 223.2 305.7 221.6 L305.7 234.9 A3.3 3.3 0 0 0 312.3 234.9 L312.3 220.7 Q315 221.4 317.7 219.6 L317.7 224.5 A3.3 3.3 0 0 0 324.3 224.5 L324.3 217.7 Q326.1 218 328 215.7 L328 212 A58 6 0 0 1 212 212 Z" fill="#fff7ec" stroke="#6b4636" stroke-width="1.3" stroke-linejoin="round"/>
        <g fill="#fff" opacity=".8"><ellipse cx="217.8" cy="222.8" rx=".9" ry="1.6"/><ellipse cx="229.8" cy="233.2" rx=".9" ry="1.6"/><ellipse cx="242.8" cy="227.5" rx=".9" ry="1.6"/><ellipse cx="255.8" cy="238.3" rx=".9" ry="1.6"/><ellipse cx="268.8" cy="226.5" rx=".9" ry="1.6"/><ellipse cx="281.8" cy="237.3" rx=".9" ry="1.6"/><ellipse cx="294.8" cy="228.5" rx=".9" ry="1.6"/><ellipse cx="307.8" cy="233.2" rx=".9" ry="1.6"/><ellipse cx="319.8" cy="222.8" rx=".9" ry="1.6"/></g>
        <ellipse cx="270" cy="212" rx="58" ry="9" fill="url(#wTopCream)"/>
        <path d="M212 212 A58 9 0 0 1 328 212" fill="none" stroke="#6b4636" stroke-width="1.8"/>
        <g class="w-piping" fill="#fff6ea" stroke="#6b4636" stroke-width=".8" stroke-linejoin="round"><g transform="translate(215 254.5)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(222.8 256.7)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(230.7 257.9)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(238.5 258.7)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(246.4 259.3)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(254.2 259.7)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(262.1 259.9)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(269.9 260)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(277.8 259.9)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(285.7 259.7)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(293.5 259.3)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(301.4 258.7)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(309.2 257.9)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(317.1 256.7)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g><g transform="translate(324.9 254.6)"><path d="M-4.4 0 C-4.4 -4 1.6 -5 4.4 -1.2 C3.6 2.2 -2 3 -4.4 0 Z"/><path class="w-shell-line" d="M-2.2 -0.6 Q0.4 -2.8 2.8 -1"/></g></g>
        <!-- top tier: vanilla buttercream, piped garland and strawberries -->
        <path d="M234 172 L234 204 A36 6 0 0 0 306 204 L306 172 Z" fill="url(#wTierCream)" stroke="#6b4636" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M234 172 L234 204 A36 6 0 0 0 306 204 L306 172 Z" fill="url(#wTierShade)"/>
        <path d="M240 182 V200" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>
        <path d="M236 184 Q244.5 195 253 186 Q261.5 197 270 187.5 Q278.5 197 287 186 Q295.5 195 304 184" fill="none" stroke="#efa9b5" stroke-width="1.7" stroke-linecap="round"/>
        <g fill="#fffaf2" stroke="#c98d93" stroke-width=".5"><circle cx="236" cy="184" r="1.9"/><circle cx="253" cy="186" r="1.9"/><circle cx="270" cy="187.5" r="2.1"/><circle cx="287" cy="186" r="1.9"/><circle cx="304" cy="184" r="1.9"/><circle cx="244.5" cy="191.8" r="1.3"/><circle cx="261.5" cy="193" r="1.3"/><circle cx="278.5" cy="193" r="1.3"/><circle cx="295.5" cy="191.8" r="1.3"/></g>
        <g class="w-piping" fill="#fff6ea" stroke="#6b4636" stroke-width=".7" stroke-linejoin="round"><g transform="translate(237 206.4)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(243.6 208.1)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(250.2 209)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(256.8 209.6)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(263.4 209.9)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(270 210)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(276.6 209.9)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(283.2 209.6)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(289.8 209)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(296.4 208.1)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g><g transform="translate(303 206.4)"><path d="M-3.4 0 C-3.4 -3.1 1.2 -3.9 3.4 -0.9 C2.8 1.7 -1.6 2.3 -3.4 0 Z"/><path class="w-shell-line" d="M-1.7 -0.5 Q0.3 -2.2 2.2 -0.8"/></g></g>
        <ellipse cx="270" cy="172" rx="36" ry="6.5" fill="url(#wTopCream)" stroke="#6b4636" stroke-width="1.8"/>
        <g class="w-piping" fill="#fffaf2" stroke="#6b4636" stroke-width=".7"><g transform="translate(239 172)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(240.9 170.3)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(246.3 168.8)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(254.5 167.7)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(264.6 167.1)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(275.4 167.1)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(285.5 167.7)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(293.7 168.8)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(299.1 170.3)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g><g transform="translate(301 172)"><circle r="2.7"/><path class="w-shell-line" d="M-1.4 0.3 A1.4 1.3 0 1 1 1 1"/></g></g>
        <g transform="translate(250 168) rotate(-14) scale(1.05)"><path d="M0 7 C-5.5 5 -7.5 -.5 -6.6 -3.8 C-5.8 -6.8 -2.4 -7.4 0 -6.4 C2.4 -7.4 5.8 -6.8 6.6 -3.8 C7.5 -.5 5.5 5 0 7 Z" fill="url(#wBerry)" stroke="#6b4636" stroke-width="1"/><g fill="#ffe9a8"><ellipse cx="-3" cy="-2" rx=".5" ry=".8"/><ellipse cx="0" cy="-3" rx=".5" ry=".8"/><ellipse cx="3" cy="-2" rx=".5" ry=".8"/><ellipse cx="-1.6" cy="1.2" rx=".5" ry=".8"/><ellipse cx="1.8" cy="1.4" rx=".5" ry=".8"/><ellipse cx="0" cy="4" rx=".5" ry=".8"/></g><path d="M-4.6 -5.6 L-1.8 -4.6 L0 -7.8 L1.8 -4.6 L4.6 -5.6 L2.6 -3.4 L-2.6 -3.4 Z" fill="#82b06f" stroke="#4f7a45" stroke-width=".6" stroke-linejoin="round"/><path d="M-3.6 -1.5 Q-4 1.5 -2 3.6" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".55"/></g>
        <g transform="translate(290 168) rotate(14) scale(1.05)"><path d="M0 7 C-5.5 5 -7.5 -.5 -6.6 -3.8 C-5.8 -6.8 -2.4 -7.4 0 -6.4 C2.4 -7.4 5.8 -6.8 6.6 -3.8 C7.5 -.5 5.5 5 0 7 Z" fill="url(#wBerry)" stroke="#6b4636" stroke-width="1"/><g fill="#ffe9a8"><ellipse cx="-3" cy="-2" rx=".5" ry=".8"/><ellipse cx="0" cy="-3" rx=".5" ry=".8"/><ellipse cx="3" cy="-2" rx=".5" ry=".8"/><ellipse cx="-1.6" cy="1.2" rx=".5" ry=".8"/><ellipse cx="1.8" cy="1.4" rx=".5" ry=".8"/><ellipse cx="0" cy="4" rx=".5" ry=".8"/></g><path d="M-4.6 -5.6 L-1.8 -4.6 L0 -7.8 L1.8 -4.6 L4.6 -5.6 L2.6 -3.4 L-2.6 -3.4 Z" fill="#82b06f" stroke="#4f7a45" stroke-width=".6" stroke-linejoin="round"/><path d="M-3.6 -1.5 Q-4 1.5 -2 3.6" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".55"/></g>
        <g class="w-piping" fill="#fffaf2" stroke="#6b4636" stroke-width=".7"><g transform="translate(299.1 173.7)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(293.7 175.2)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(285.5 176.3)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(275.4 176.9)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(264.6 176.9)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(254.5 176.3)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(246.3 175.2)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g><g transform="translate(240.9 173.7)"><circle r="2.9"/><path class="w-shell-line" d="M-1.5 0.3 A1.5 1.4 0 1 1 1 1"/></g></g>
        <g fill="#f3a6b6" stroke="#b8707f" stroke-width=".4"><circle cx="256" cy="172.7" r="1.6"/><circle cx="257.8" cy="174" r="1.6"/><circle cx="257.1" cy="176.1" r="1.6"/><circle cx="254.9" cy="176.1" r="1.6"/><circle cx="254.2" cy="174" r="1.6"/><circle cx="284" cy="172.7" r="1.6"/><circle cx="285.8" cy="174" r="1.6"/><circle cx="285.1" cy="176.1" r="1.6"/><circle cx="282.9" cy="176.1" r="1.6"/><circle cx="282.2" cy="174" r="1.6"/></g><g fill="#f6d36c"><circle cx="256" cy="174.6" r="1"/><circle cx="284" cy="174.6" r="1"/></g>
        <path class="w-warm" d="M234 172 L234 204 A36 6 0 0 0 306 204 L306 172 A36 6.5 0 0 0 234 172 Z" fill="url(#wCakeLight)"/>
        <path class="w-warm" d="M212 212 L212 252 A58 8 0 0 0 328 252 L328 212 A58 9 0 0 0 212 212 Z" fill="url(#wCakeLight)" opacity=".7"/>

        <!-- candle -->
        <rect x="265.5" y="128" width="9" height="44" rx="2.5" fill="url(#wCandle)" stroke="#6b4636" stroke-width="1.4"/>
        <g stroke="#f19db0" stroke-width="2.2" stroke-linecap="round">
          <path d="M267 138 L273.4 133"/><path d="M267 148 L273.4 143"/><path d="M267 158 L273.4 153"/><path d="M267 167.5 L273.4 162.5"/>
        </g>
        <path d="M267.4 131 V169" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>
        <path d="M266 130.5 C266 128.5 274 128.5 274 130.5 C274 132 273 132 273 134.5 C273 136.4 271.4 136.4 271.4 134.5 L271.4 132.2 C268 132.6 266 132.4 266 130.5 Z" fill="#fff9f2" stroke="#6b4636" stroke-width=".8"/>
        <path d="M270 128 L270 120" stroke="#3a2a20" stroke-width="1.6" stroke-linecap="round"/>
        <circle class="w-ember" cx="270" cy="120" r="1.6" fill="#ff8a3d"/>

        <g class="w-smoke" fill="none" stroke="#c8ccd6" stroke-width="1.6" stroke-linecap="round">
          <path d="M270 119 C266 110 274 104 270 95 C266 86 274 80 270 70"/>
          <path d="M270 119 C274 111 266 104 271 96 C276 88 267 82 272 72"/>
          <path d="M270 119 C268 112 273 106 269 99 C265 92 272 86 268 78"/>
        </g>

        <g class="w-flame">
          <g class="w-flame-flicker">
            <ellipse cx="270" cy="109" rx="20" ry="25" fill="url(#wHalo)"/>
            <path d="M270 96 C276 105 279.5 111 278 117 C277 121.5 274 123.5 270 123.5 C266 123.5 263 121.5 262 117 C260.5 111 264 105 270 96 Z" fill="url(#wFlame)"/>
            <path d="M270 104 C273 109 274.6 113 274 116.5 C273.4 119.2 272 120.4 270 120.4 C268 120.4 266.6 119.2 266 116.5 C265.4 113 267 109 270 104 Z" fill="#fffbe8" opacity=".75"/>
            <path d="M270 113 C272.2 115.6 272.8 118 272 120.2 C271.4 121.6 270.8 122 270 122 C269.2 122 268.6 121.6 268 120.2 C267.2 118 267.8 115.6 270 113 Z" fill="#8fb5ff" opacity=".55"/>
          </g>
        </g>
        </g>
      </g>

      <!-- THE KITTEN -->
      <g class="w-kit" id="wishCat" tabindex="0" role="button" aria-label="The kitten. Tap to say hi.">

        <!-- back layer: tail, body, head (hidden behind the table's far edge while climbing) -->
        <g class="w-kit-back">
          <ellipse class="w-kit-shadow" cx="120" cy="274" rx="64" ry="6" fill="#000"/>
          <g class="w-move"><g class="w-pose"><g class="w-dance">

            <g class="w-tail">
              <path d="M154 266 C182 272 196 258 191 240 C188 228 194 218 202 221" fill="none" stroke="#6b4636" stroke-width="13" stroke-linecap="round"/>
              <path d="M154 266 C182 272 196 258 191 240 C188 228 194 218 202 221" fill="none" stroke="#fffdfb" stroke-width="8.2" stroke-linecap="round"/>
              <path d="M192 226 C195 220 199 219 202 221" fill="none" stroke="#f1e2dc" stroke-width="5" stroke-linecap="round"/>
            </g>

            <g class="w-body">
              <path d="M90 196 C78 214 68 240 70 260 C71 270 82 273 118 273 C154 273 165 270 166 260 C168 240 158 214 146 196 Z" fill="url(#wBodyShade)" stroke="#6b4636" stroke-width="2.6" stroke-linejoin="round"/>
              <path class="w-warm" d="M90 196 C78 214 68 240 70 260 C71 270 82 273 118 273 C154 273 165 270 166 260 C168 240 158 214 146 196 Z" fill="url(#wWarm)"/>
              <g fill="none" stroke="#6b4636" stroke-width="1.5" stroke-linecap="round" opacity=".4">
                <path d="M75 256 C75 238 88 230 98 240"/>
                <path d="M161 256 C161 238 148 230 138 240"/>
              </g>
              <path d="M106 207 L110 214 L114 208 L118 216 L122 208 L126 214 L130 207" fill="none" stroke="#e7d6cf" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
              <ellipse cx="80" cy="270" rx="13" ry="5.5" fill="#fffdfb" stroke="#6b4636" stroke-width="2"/>
              <ellipse cx="156" cy="270" rx="13" ry="5.5" fill="#fffdfb" stroke="#6b4636" stroke-width="2"/>
            </g>

            <g class="w-head-wrap">
              <g class="w-head-bob">
                <g class="w-head">

                  <g class="w-ear w-ear-l">
                    <path d="M64 150 C58 124 62 106 72 96 C86 100 98 110 106 124 Z" fill="#fffdfb" stroke="#6b4636" stroke-width="2.6" stroke-linejoin="round"/>
                    <path d="M70 140 C67 124 70 112 76 106 C84 110 92 116 97 124 Z" fill="#f7c0c6"/>
                    <path d="M74 126 Q78 119 83 116 M76 134 Q81 127 87 124" fill="none" stroke="#fffdfb" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>
                  </g>
                  <g class="w-ear w-ear-r">
                    <path d="M172 150 C178 124 174 106 164 96 C150 100 138 110 130 124 Z" fill="#fffdfb" stroke="#6b4636" stroke-width="2.6" stroke-linejoin="round"/>
                    <path d="M166 140 C169 124 166 112 160 106 C152 110 144 116 139 124 Z" fill="#f7c0c6"/>
                    <path d="M162 126 Q158 119 153 116 M160 134 Q155 127 149 124" fill="none" stroke="#fffdfb" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>
                  </g>

                  <!-- puffed-cheek bulges sit behind the head outline -->
                  <circle class="w-puff w-puff-l" cx="66" cy="186" r="13" fill="#fffdfb" stroke="#6b4636" stroke-width="2.4"/>
                  <circle class="w-puff w-puff-r" cx="170" cy="186" r="13" fill="#fffdfb" stroke="#6b4636" stroke-width="2.4"/>

                  <g fill="#fffdfb" stroke="#6b4636" stroke-width="2.2" stroke-linejoin="round">
                    <path d="M60 170 L47 176 L59 181 L50 188 L64 190 Z"/>
                    <path d="M176 170 L189 176 L177 181 L186 188 L172 190 Z"/>
                  </g>

                  <path d="M118 116 C156 116 180 136 180 164 C180 190 156 204 118 204 C80 204 56 190 56 164 C56 136 80 116 118 116 Z" fill="url(#wHeadShade)" stroke="#6b4636" stroke-width="2.6"/>
                  <path class="w-warm" d="M118 116 C156 116 180 136 180 164 C180 190 156 204 118 204 C80 204 56 190 56 164 C56 136 80 116 118 116 Z" fill="url(#wWarm)"/>
                  <path d="M111 121 Q114 127 116 121 M120 121 Q122 127 125 121" fill="none" stroke="#eadbd4" stroke-width="1.4" stroke-linecap="round"/>

                  <g class="w-flower">
                    <circle cx="80" cy="109.4" r="5.2" fill="#f9bfd0" stroke="#e58fa9" stroke-width="1"/>
                    <circle cx="89" cy="115.4" r="5.2" fill="#f9bfd0" stroke="#e58fa9" stroke-width="1"/>
                    <circle cx="86" cy="125.4" r="5.2" fill="#f9bfd0" stroke="#e58fa9" stroke-width="1"/>
                    <circle cx="75" cy="125.4" r="5.2" fill="#f9bfd0" stroke="#e58fa9" stroke-width="1"/>
                    <circle cx="71" cy="115.4" r="5.2" fill="#f9bfd0" stroke="#e58fa9" stroke-width="1"/>
                    <circle cx="80.2" cy="118" r="3.6" fill="#f8d56f" stroke="#e2b34c" stroke-width=".8"/>
                  </g>

                  <g class="w-face">
                    <g class="w-cheek">
                      <ellipse cx="82" cy="184" rx="11.5" ry="7" fill="url(#wCheek)"/>
                      <path d="M78 182 l-2.4 4 M83 182 l-2.4 4 M88 182 l-2.4 4" stroke="#e57f92" stroke-width="1.1" stroke-linecap="round"/>
                    </g>
                    <g class="w-cheek">
                      <ellipse cx="154" cy="184" rx="11.5" ry="7" fill="url(#wCheek)"/>
                      <path d="M150 182 l-2.4 4 M155 182 l-2.4 4 M160 182 l-2.4 4" stroke="#e57f92" stroke-width="1.1" stroke-linecap="round"/>
                    </g>

                    <g class="w-brows" fill="none" stroke="#6b4636" stroke-width="1.8" stroke-linecap="round">
                      <path class="w-brow-l" d="M89 147 Q95 144 101 146"/>
                      <path class="w-brow-r" d="M135 146 Q141 144 147 147"/>
                    </g>

                    <g class="w-eyes-open">
                      <g class="w-look">
                        <g class="w-eye w-eye-l">
                          <ellipse cx="96" cy="166" rx="9.6" ry="11" fill="url(#wIris)" stroke="#3a2217" stroke-width="1.2"/>
                          <g class="w-pupil">
                            <ellipse cx="96.6" cy="168" rx="4.8" ry="6" fill="#24130a"/>
                            <circle cx="92.6" cy="161.4" r="3.4" fill="#fff"/>
                            <circle cx="100" cy="171.6" r="1.6" fill="#fff" opacity=".9"/>
                            <path class="w-glint" d="M100 157.4 Q100.5 159.5 102.6 160 Q100.5 160.5 100 162.6 Q99.5 160.5 97.4 160 Q99.5 159.5 100 157.4 Z" fill="#fff"/>
                          </g>
                          <path d="M85.4 162 Q88 154.4 96 154.6 Q103.4 154.8 106.6 161 M85.4 162 L82.4 159.4" fill="none" stroke="#3a2217" stroke-width="2.6" stroke-linecap="round"/>
                        </g>
                        <g class="w-eye w-eye-r">
                          <ellipse cx="140" cy="166" rx="9.6" ry="11" fill="url(#wIris)" stroke="#3a2217" stroke-width="1.2"/>
                          <g class="w-pupil">
                            <ellipse cx="140.6" cy="168" rx="4.8" ry="6" fill="#24130a"/>
                            <circle cx="136.6" cy="161.4" r="3.4" fill="#fff"/>
                            <circle cx="144" cy="171.6" r="1.6" fill="#fff" opacity=".9"/>
                            <path class="w-glint" d="M144 157.4 Q144.5 159.5 146.6 160 Q144.5 160.5 144 162.6 Q143.5 160.5 141.4 160 Q143.5 159.5 144 157.4 Z" fill="#fff"/>
                          </g>
                          <path d="M150.6 162 Q148 154.4 140 154.6 Q132.6 154.8 129.4 161 M150.6 162 L153.6 159.4" fill="none" stroke="#3a2217" stroke-width="2.6" stroke-linecap="round"/>
                        </g>
                      </g>
                    </g>

                    <g class="w-eyes-shut" fill="none" stroke="#3a2217" stroke-width="2.4" stroke-linecap="round">
                      <path d="M86 165 Q96 172 106 165"/>
                      <path d="M130 165 Q140 172 150 165"/>
                    </g>
                    <g class="w-eyes-squeeze" fill="none" stroke="#3a2217" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M88 159 L102 166 L88 173"/>
                      <path d="M148 159 L134 166 L148 173"/>
                    </g>
                    <g class="w-eyes-happy" fill="none" stroke="#3a2217" stroke-width="2.6" stroke-linecap="round">
                      <path d="M86 169 Q96 156 106 169"/>
                      <path d="M130 169 Q140 156 150 169"/>
                    </g>

                    <path d="M114.4 176 Q118 174.6 121.6 176 Q121 179 118 180.2 Q115 179 114.4 176 Z" fill="#f29aa8" stroke="#6b4636" stroke-width="1.1" stroke-linejoin="round"/>

                    <g class="w-mouths" transform="translate(0 -31)" stroke="#6b4636" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                      <path class="w-m w-m-normal" d="M118 211.2 V213 M111.5 213 Q114.8 218 118 213 Q121.2 218 124.5 213" fill="none"/>
                      <g class="w-m w-m-talk">
                        <path d="M118 211.2 V212.6" fill="none"/>
                        <path d="M112.5 213.2 Q118 213.8 123.5 213.2 Q122.5 222 118 222 Q113.5 222 112.5 213.2 Z" fill="#e76f80"/>
                        <path d="M114.6 219.2 Q118 216.6 121.4 219.2 Q118 221.6 114.6 219.2 Z" fill="#f7a8b4" stroke="none"/>
                      </g>
                      <g class="w-m w-m-smile">
                        <path d="M118 211.2 V212.4" fill="none"/>
                        <path d="M109 213 Q118 215 127 213 Q125.5 227 118 227 Q110.5 227 109 213 Z" fill="#e76f80"/>
                        <path d="M112.6 222 Q118 217.4 123.4 222 Q118 226 112.6 222 Z" fill="#f7a8b4" stroke="none"/>
                      </g>
                      <path class="w-m w-m-puff" d="M113 216 Q115.5 214.2 118 216 Q120.5 214.2 123 216" fill="none"/>
                      <ellipse class="w-m w-m-o" cx="120" cy="217" rx="3.2" ry="3.8" fill="#c95468"/>
                    </g>

                    <g class="w-whiskers" stroke="#6b4636" stroke-width="1.2" stroke-linecap="round" opacity=".5">
                      <path d="M62 176 L46 171"/>
                      <path d="M62 182 L45 183"/>
                      <path d="M174 176 L190 171"/>
                      <path d="M174 182 L191 183"/>
                    </g>
                  </g>
                </g>
              </g>
            </g>

          </g></g></g>
        </g>

        <!-- front layer: front legs and paws -->
        <g class="w-kit-front">
          <g class="w-move"><g class="w-pose"><g class="w-dance">
            <g class="w-paws">
              <g class="w-leg w-leg-l"><g class="w-arm w-arm-l">
                <path d="M90 210 C89.5 226 90.6 238 92.2 247.5 L93 257 L107 257 L107.8 247.5 C109.4 238 110.5 226 110 210 Z" fill="url(#wLegShade)"/>
                <path d="M90 210 C89.5 226 90.6 238 92.2 247.5 M107.8 247.5 C109.4 238 110.5 226 110 210" fill="none" stroke="#6b4636" stroke-width="2.3" stroke-linecap="round"/>
                <path d="M94.6 216 C94.2 230 95 240 96.2 248" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>
                <g class="w-hand">
                  <path d="M92.2 247.5 C89.4 252.5 87.4 258.5 87.6 264 C87.8 269.4 90.6 273.4 95 273.2 C96.8 274.6 103.2 274.6 105 273.2 C109.4 273.4 112.2 269.4 112.4 264 C112.6 258.5 110.6 252.5 107.8 247.5 L107.5 243 L92.5 243 Z" fill="url(#wLegShade)"/>
                  <path d="M92.2 247.5 C89.4 252.5 87.4 258.5 87.6 264 C87.8 269.4 90.6 273.4 95 273.2 C96.8 274.6 103.2 274.6 105 273.2 C109.4 273.4 112.2 269.4 112.4 264 C112.6 258.5 110.6 252.5 107.8 247.5" fill="none" stroke="#6b4636" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>
                  <path d="M93.4 250.6 Q100 254.2 106.6 250.6" fill="none" stroke="#e6d3cb" stroke-width="1.3" stroke-linecap="round"/>
                  <path d="M91.2 263 Q92.6 257.4 97 255.4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".9"/>
                  <path d="M95 273 Q94.4 270 95.6 267.2 M105 273 Q105.6 270 104.4 267.2" fill="none" stroke="#6b4636" stroke-width="1.3" stroke-linecap="round"/>
                  <g class="w-pads" fill="#f4a3b2" stroke="#d98394" stroke-width=".5">
                    <path d="M100 255.8 C104.4 255.8 106.4 259.2 105.6 261.5 C104.9 263.6 102.6 263.1 100 263.1 C97.4 263.1 95.1 263.6 94.4 261.5 C93.6 259.2 95.6 255.8 100 255.8 Z"/>
                    <ellipse cx="92.8" cy="265.6" rx="1.9" ry="2.3"/><ellipse cx="97.4" cy="268.6" rx="2" ry="2.4"/><ellipse cx="102.6" cy="268.6" rx="2" ry="2.4"/><ellipse cx="107.2" cy="265.6" rx="1.9" ry="2.3"/>
                  </g>
                </g>
              </g></g>
              <g class="w-leg w-leg-r"><g class="w-arm w-arm-r"><g transform="matrix(-1 0 0 1 236 0)">
                <path d="M90 210 C89.5 226 90.6 238 92.2 247.5 L93 257 L107 257 L107.8 247.5 C109.4 238 110.5 226 110 210 Z" fill="url(#wLegShade)"/>
                <path d="M90 210 C89.5 226 90.6 238 92.2 247.5 M107.8 247.5 C109.4 238 110.5 226 110 210" fill="none" stroke="#6b4636" stroke-width="2.3" stroke-linecap="round"/>
                <path d="M94.6 216 C94.2 230 95 240 96.2 248" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>
                <g class="w-hand">
                  <path d="M92.2 247.5 C89.4 252.5 87.4 258.5 87.6 264 C87.8 269.4 90.6 273.4 95 273.2 C96.8 274.6 103.2 274.6 105 273.2 C109.4 273.4 112.2 269.4 112.4 264 C112.6 258.5 110.6 252.5 107.8 247.5 L107.5 243 L92.5 243 Z" fill="url(#wLegShade)"/>
                  <path d="M92.2 247.5 C89.4 252.5 87.4 258.5 87.6 264 C87.8 269.4 90.6 273.4 95 273.2 C96.8 274.6 103.2 274.6 105 273.2 C109.4 273.4 112.2 269.4 112.4 264 C112.6 258.5 110.6 252.5 107.8 247.5" fill="none" stroke="#6b4636" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>
                  <path d="M93.4 250.6 Q100 254.2 106.6 250.6" fill="none" stroke="#e6d3cb" stroke-width="1.3" stroke-linecap="round"/>
                  <path d="M91.2 263 Q92.6 257.4 97 255.4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".9"/>
                  <path d="M95 273 Q94.4 270 95.6 267.2 M105 273 Q105.6 270 104.4 267.2" fill="none" stroke="#6b4636" stroke-width="1.3" stroke-linecap="round"/>
                  <g class="w-pads" fill="#f4a3b2" stroke="#d98394" stroke-width=".5">
                    <path d="M100 255.8 C104.4 255.8 106.4 259.2 105.6 261.5 C104.9 263.6 102.6 263.1 100 263.1 C97.4 263.1 95.1 263.6 94.4 261.5 C93.6 259.2 95.6 255.8 100 255.8 Z"/>
                    <ellipse cx="92.8" cy="265.6" rx="1.9" ry="2.3"/><ellipse cx="97.4" cy="268.6" rx="2" ry="2.4"/><ellipse cx="102.6" cy="268.6" rx="2" ry="2.4"/><ellipse cx="107.2" cy="265.6" rx="1.9" ry="2.3"/>
                  </g>
                </g>
              </g></g></g>
            </g>
          </g></g></g>
        </g>

        <g class="w-hearts" transform="translate(0 -44)" fill="#f0697b" stroke="#6b4636" stroke-width="1">
          <path class="w-heart" d="M168 140 C168 135 174 134 175 138.5 C176 134 182 135 182 140 C182 145 175 149 175 149 C175 149 168 145 168 140 Z"/>
          <path class="w-heart" d="M182 158 C182 154.5 186 153.8 187 157 C188 153.8 192 154.5 192 158 C192 161.5 187 164.5 187 164.5 C187 164.5 182 161.5 182 158 Z"/>
          <path class="w-heart" d="M150 132 C150 129 153.4 128.4 154.2 131.2 C155 128.4 158.4 129 158.4 132 C158.4 135 154.2 137.6 154.2 137.6 C154.2 137.6 150 135 150 132 Z"/>
        </g>

        <g class="w-sparkles" fill="#ffe7a8">
          <path class="w-spark" d="M44 122 Q45.1 126.9 50 128 Q45.1 129.1 44 134 Q42.9 129.1 38 128 Q42.9 126.9 44 122 Z"/>
          <path class="w-spark" d="M206 119 Q206.9 123.1 211 124 Q206.9 124.9 206 129 Q205.1 124.9 201 124 Q205.1 123.1 206 119 Z"/>
          <path class="w-spark" d="M184 76 Q184.7 79.3 188 80 Q184.7 80.7 184 84 Q183.3 80.7 180 80 Q183.3 79.3 184 76 Z"/>
          <path class="w-spark" d="M30 200 Q30.7 203.3 34 204 Q30.7 204.7 30 208 Q29.3 204.7 26 204 Q29.3 203.3 30 200 Z"/>
        </g>
      </g>

      <!-- airflow from the kitten to the candle -->
      <g class="w-air" fill="none" stroke="#e6eefb" stroke-linecap="round">
        <path d="M136 184 Q200 144 258 104"/>
        <path d="M138 190 Q206 154 262 110"/>
        <path d="M134 178 Q194 132 252 98"/>
      </g>

    </svg>

  </div>

  <audio id="wishAudio" src="assets/audio/wish-bgm.mp3" preload="none" loop></audio>
  <p class="w-sound-status" id="wishSoundStatus" role="status" aria-live="polite"></p>

  <div class="w-panel">

    <div class="w-actions">
      <div>
        <button id="wishYes" class="w-primary" hidden>Yes, let's do it!</button>
      </div>
    </div>

    <div class="w-message">
      <div class="w-fade" id="wishTitle"><h2>Wish made? ✨</h2></div>
      <div class="w-fade" id="wishLine1"><p>I hope every little wish your heart quietly holds finds its way to you.</p></div>
      <div class="w-fade" id="wishLine2"><p>Keep wishing. Keep dreaming. Keep shining.</p></div>
    </div>

  </div>

  <div class="controls">
    <button id="wishReplay" hidden>Replay</button>
    <button id="wishBack">Back</button>
    <button id="wishNext">Next &rarr;</button>
  </div>

</section>


<!-- NOTE -->

<section class="note-view" id="noteView" hidden>

  <div class="note-paper">
    <img class="note-paper-image" src="assets/images/birthday-letter.jpg" width="768" height="1344" alt="A handwritten birthday letter to Riya, wishing her happiness and celebrating the person she is. With all my affection, Subha.">
  </div>

  <div class="note-music">
    <div class="note-music-card">
      <svg class="note-music-flower" viewBox="0 0 42 100" fill="none" aria-hidden="true">
        <path d="M7 95C10 64 18 42 30 12M11 68C20 69 26 65 31 58M15 52C13 42 10 38 6 35M21 33C27 34 31 31 34 27" stroke="#755743" stroke-width="1.4" stroke-linecap="round"/>
        <g fill="#a9454c">
          <circle cx="30" cy="12" r="4"/><circle cx="27" cy="9" r="3"/><circle cx="33" cy="9" r="3"/>
          <circle cx="6" cy="35" r="4"/><circle cx="3" cy="32" r="3"/><circle cx="9" cy="31" r="3"/>
          <circle cx="34" cy="27" r="4"/><circle cx="31" cy="24" r="3"/><circle cx="37" cy="24" r="3"/>
          <circle cx="31" cy="58" r="4"/><circle cx="28" cy="55" r="3"/><circle cx="34" cy="55" r="3"/>
        </g>
      </svg>
      <button id="noteMusicPlay" class="note-music-play" type="button" aria-label="Play মাঝে মাঝে তব দেখা পাই" aria-pressed="false">
        <svg class="note-music-play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3.5v17l13-8.5z"/></svg>
        <svg class="note-music-pause-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>
      </button>
      <div class="note-music-details">
        <div class="note-music-title" lang="bn">মাঝে মাঝে তব দেখা পাই</div>
        <div class="note-music-artist">Mahtim Shakib</div>
        <div class="note-music-progress">
          <input id="noteMusicSeek" type="range" min="0" max="0" value="0" step="0.1" aria-label="Seek song" disabled>
          <span class="note-music-time"><span id="noteMusicCurrent">0:00</span> / <span id="noteMusicDuration">--:--</span></span>
        </div>
      </div>
    </div>
    <p id="noteMusicStatus" class="note-music-status" role="status" aria-live="polite"></p>
    <audio id="noteMusicAudio" preload="metadata" src="assets/audio/MAJHEY MAJHEY TOBO - TAPOSH FEAT. MAHTIM SHAKIB  OMZ WIND OF CHANGE [ S06 ].mp3"></audio>
  </div>

  <div class="controls note-controls">

    <button class="back-to-menu">
      Back
    </button>

  </div>

</section>


<!-- MAIN EXPERIENCE -->

<section id="stage">

  <div class="eyebrow">
    A THOUGHT, MADE OF PIXELS
  </div>

  <div id="canvasWrap">

    <div id="giftIntro" class="gift-intro" hidden aria-live="polite"></div>
    <canvas id="art" role="img" aria-label="RIYA letters burst and form an animated portrait"></canvas>

  </div>

  <div class="caption">
    MADE OF LITTLE THINGS
    <button id="openBookGift" class="book-gift-trigger" type="button" aria-label="Open a little book gift">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="9" width="18" height="12" rx="1"></rect>
        <path d="M2 6h20v3H2zM12 6v15M12 6C8 6 6 5 6 3.5S7 1 8.5 1C10.5 1 12 3.5 12 6Zm0 0c4 0 6-1 6-2.5S17 1 15.5 1C13.5 1 12 3.5 12 6Z"></path>
      </svg>
    </button>
  </div>

  <div class="controls">

    <button id="restart">
      Restart
    </button>

    <button class="back-to-menu">
      Back
    </button>
<!-- 
    <button id="musicBtn">
      Play music
    </button> -->

    <button id="giftNext">
      Next &rarr;
    </button>

  </div>
<!-- 
  <div class="music-status" id="musicStatus">
    Optional music
  </div>

  <div class="footer">
    MADE WITH A LITTLE CODE
  </div> -->

</section>

</main>

<dialog id="bookGift" class="book-gift" aria-labelledby="bookGiftTitle">
  <div class="book-gift-content">
    <button id="closeBookGift" class="book-gift-back" type="button">← Back to the gift</button>
    <h2 id="bookGiftTitle" class="book-gift-sr-only">A Little Bundle of Joy</h2>
    <div class="book-gift-artwork">
      <img src="assets/images/book-gift.jpg" width="768" height="1665" alt="A Little Bundle of Joy. They've been waiting for you. Three books: সাতকাহন by সমরেশ মজুমদার, জোনাকিদের বাড়ি by স্মরণজিৎ চক্রবর্তী, and ফেলুদা সমগ্র by সত্যজিৎ রায়.">
      <button class="book-claim book-claim-one" type="button" aria-label="Claim সাতকাহন"></button>
      <button class="book-claim book-claim-two" type="button" aria-label="Claim জোনাকিদের বাড়ি"></button>
      <button class="book-claim book-claim-three" type="button" aria-label="Claim ফেলুদা সমগ্র"></button>
    </div>
  </div>
</dialog>

<dialog id="bookClaimDialog" class="book-claim-dialog" aria-labelledby="bookClaimMessage">
  <div class="book-claim-heart" aria-hidden="true">♡</div>
  <p id="bookClaimMessage">Hihihi! Please inform the site admin. Books are waiting for you</p>
  <button id="closeBookClaim" type="button">Okay ♡</button>
</dialog>


<!-- AUDIO -->

<audio id="audio" loop></audio>


<script src="script.js"></script>
<script src="wish.js"></script>
<script src="balloon.js"></script>
<script src="book-gift.js"></script>
<script src="note-player.js"></script>
<script src="menu-audio.js"></script>

</body>
</html>

