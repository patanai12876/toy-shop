// Original, reusable toy illustrations for the demo.
const ToyArt = (() => {
  const colors = {
    blue: ['#8cddff','#258df4','#1260c9'], red: ['#ffaaa0','#ff594f','#c52d39'],
    yellow: ['#fff19a','#ffcc32','#e99817'], mint: ['#baf4cb','#54c895','#269475'],
    pink: ['#ffd0de','#ff84b1','#d4538b'], purple: ['#d8b8ff','#9869ed','#6740ba'],
    brown: ['#f7cd91','#d99752','#a35d2d'], cream: ['#fff7db','#f6dcaa','#d4a56e'],
    white: ['#ffffff','#edf6ff','#b6d2e4'], dark: ['#73849c','#394864','#202b43']
  };
  let serial = 0;
  function defs(p) {
    return '<defs>' + Object.entries(colors).map(([key,c]) =>
      `<radialGradient id="${p}-${key}" cx="30%" cy="22%" r="83%"><stop stop-color="${c[0]}"/><stop offset=".52" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`
    ).join('') + `<linearGradient id="${p}-side" x2="0" y2="1"><stop stop-color="#ffffff" stop-opacity=".3"/><stop offset="1" stop-color="#14294c" stop-opacity=".17"/></linearGradient><filter id="${p}-shadow" x="-35%" y="-60%" width="170%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
  }
  function pieces(p) {
    const f = c => `url(#${p}-${c})`;
    const shadow = (x,y,rx,ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#263b5c" opacity=".18" filter="url(#${p}-shadow)"/>`;
    const ellipse = (x,y,rx,ry,c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f(c)}"/>`;
    const rect = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f(c)}"/>`;
    function block(x,y,s,c,letter) {
      return `<g transform="translate(${x} ${y}) scale(${s/70})"><path d="M0 15 42 0 70 13 28 30Z" fill="${f(c)}"/><path d="M0 15 28 30 28 70 0 53Z" fill="${f(c)}"/><path d="M0 15 28 30 28 70 0 53Z" fill="#15274b" opacity=".16"/><path d="M28 30 70 13 70 53 28 70Z" fill="${f(c)}"/><path d="M31 32 67 18" stroke="white" opacity=".28" stroke-width="2" stroke-linecap="round"/>${letter ? `<text x="49" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#fff" opacity=".85" transform="rotate(-12 49 45)">${letter}</text>` : ''}</g>`;
    }
    function bear() {
      return shadow(104,190,72,10) +
      ellipse(54,52,23,24,'brown')+ellipse(151,51,23,24,'brown')+
      ellipse(54,52,12,13,'cream')+ellipse(151,51,12,13,'cream')+
      `<g transform="rotate(-9 103 129)">${ellipse(49,134,23,38,'brown')}${ellipse(156,132,22,37,'brown')}</g>`+
      ellipse(103,137,49,47,'brown')+ellipse(104,144,32,33,'cream')+
      ellipse(101,74,58,51,'brown')+ellipse(101,89,28,19,'cream')+
      ellipse(79,73,5,7,'dark')+ellipse(125,73,5,7,'dark')+
      `<path d="M92 84 Q101 77 110 84 Q109 92 101 94 Q94 91 92 84" fill="#51392c"/><path d="M101 94 Q96 101 90 97 M101 94 Q107 101 114 97" fill="none" stroke="#805030" stroke-width="2.5" stroke-linecap="round"/><path d="M76 111 101 119 126 110 119 130 101 121 82 132Z" fill="${f('red')}"/>`+
      ellipse(62,174,28,22,'brown')+ellipse(143,174,28,22,'brown')+
      ellipse(61,177,17,13,'cream')+ellipse(145,177,17,13,'cream');
    }
    function car() {
      return shadow(106,152,91,12)+
      `<path d="M17 112 Q18 99 37 96 L61 88 81 62 Q88 55 103 56 L139 62 Q151 66 163 91 L186 98 Q198 103 197 122 L193 138 24 141Z" fill="${f('blue')}"/>
      <path d="M67 89 85 66 Q92 62 101 64 L108 65 111 90Z M116 66 139 70 Q149 74 156 91 L120 90Z" fill="${f('white')}"/>
      <path d="M21 111 Q96 100 191 106" stroke="#8ed6ff" stroke-width="3" fill="none" opacity=".8"/>
      <path d="M113 94 114 127 M122 99 137 99" fill="none" stroke="#1764b6" stroke-width="3" stroke-linecap="round"/>
      <path d="M18 112 32 108 35 116 19 120Z" fill="#ffdd5c"/><path d="M181 105 195 110 196 117 183 114Z" fill="#ff6a59"/>`+
      ellipse(57,137,20,20,'dark')+ellipse(57,137,10,10,'white')+
      ellipse(161,135,20,20,'dark')+ellipse(161,135,10,10,'white');
    }
    function blocks() {
      return shadow(103,182,86,11)+block(13,104,71,'blue','A')+block(78,110,73,'yellow','B')+
      block(124,83,64,'red','C')+block(49,48,70,'mint','D')+block(92,18,54,'purple','E');
    }
    function puzzle() {
      return shadow(104,175,82,11)+
      `<g transform="rotate(-8 102 105)"><rect x="22" y="49" width="162" height="118" rx="17" fill="${f('brown')}"/><rect x="27" y="42" width="155" height="115" rx="15" fill="${f('cream')}"/>
      <path d="M38 59 H98 V76 C83 68 80 91 98 90 V101 H78 C85 116 62 119 63 101 H38Z" fill="${f('red')}"/>
      <path d="M104 59 H163 V99 H143 C151 83 127 80 128 99 H104 V85 C120 90 121 71 104 73Z" fill="${f('blue')}"/>
      <path d="M38 107 H58 C53 124 76 126 76 107 H98 V143 H38Z" fill="${f('yellow')}"/>
      <path d="M104 105 H124 C119 87 143 88 142 105 H163 V143 H104Z" fill="${f('mint')}"/></g>`;
    }
    function doll() {
      return shadow(104,191,47,8)+ellipse(76,74,19,39,'brown')+ellipse(132,74,19,39,'brown')+
      ellipse(104,61,40,40,'brown')+ellipse(104,68,31,31,'cream')+
      `<path d="M74 57 Q78 22 110 29 Q137 31 137 54 Q117 51 107 39 Q95 56 74 57" fill="${f('brown')}"/>`+
      ellipse(91,66,3.5,5,'dark')+ellipse(116,66,3.5,5,'dark')+
      `<path d="M98 80 Q104 86 111 80" fill="none" stroke="#ba6759" stroke-width="2.5" stroke-linecap="round"/>`+
      ellipse(73,119,10,26,'cream')+ellipse(135,119,10,26,'cream')+
      `<path d="M84 97 Q104 106 124 97 L143 156 Q104 170 65 156Z" fill="${f('pink')}"/><path d="M74 148 Q104 158 135 148" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4"/>`+
      rect(85,157,14,27,7,'cream')+rect(109,157,14,27,7,'cream')+ellipse(90,185,14,7,'purple')+ellipse(119,185,14,7,'purple');
    }
    function robot() {
      return shadow(103,187,61,9)+rect(66,147,26,32,8,'blue')+rect(113,147,26,32,8,'blue')+
      rect(58,172,39,15,7,'yellow')+rect(109,172,39,15,7,'yellow')+
      rect(44,104,19,43,9,'red')+rect(145,104,19,43,9,'red')+
      rect(63,99,84,57,15,'blue')+rect(80,111,50,30,7,'white')+
      ellipse(92,126,6,6,'red')+ellipse(117,126,6,6,'mint')+
      rect(99,35,8,17,3,'dark')+ellipse(103,31,10,10,'yellow')+
      rect(62,46,86,54,17,'mint')+rect(72,56,66,30,10,'white')+
      ellipse(87,70,5,7,'dark')+ellipse(123,70,5,7,'dark')+
      `<path d="M96 79 Q105 85 114 79" stroke="#4c6475" fill="none" stroke-width="2" stroke-linecap="round"/>`;
    }
    function rings() {
      return shadow(103,183,66,9)+ellipse(104,169,59,13,'blue')+rect(99,42,10,125,5,'cream')+
      ellipse(104,151,52,16,'red')+ellipse(104,144,50,12,'red')+
      ellipse(104,128,44,15,'yellow')+ellipse(104,121,42,11,'yellow')+
      ellipse(104,106,36,14,'mint')+ellipse(104,100,35,10,'mint')+
      ellipse(104,85,28,13,'blue')+ellipse(104,79,27,9,'blue')+ellipse(104,60,17,18,'pink');
    }
    function artkit() {
      return shadow(102,175,81,10)+
      `<g transform="rotate(-9 94 110)"><path d="M25 103 Q31 56 84 47 Q140 43 159 82 Q178 121 132 153 Q111 168 94 151 Q83 137 73 143 Q32 160 25 132Z" fill="${f('cream')}"/>
      ${ellipse(62,87,13,12,'red')}${ellipse(91,70,13,12,'yellow')}${ellipse(122,78,13,12,'blue')}${ellipse(138,105,13,12,'mint')}${ellipse(52,117,12,11,'purple')}</g>
      <g transform="rotate(29 144 111)"><rect x="139" y="38" width="10" height="111" rx="5" fill="${f('red')}"/><path d="M139 145 149 145 147 157 141 157Z" fill="${f('white')}"/><path d="M141 156 Q137 169 145 175 Q154 164 147 156Z" fill="${f('brown')}"/></g>`;
    }
    function gift() {
      return shadow(104,185,70,9)+rect(43,96,119,81,9,'blue')+rect(37,81,131,25,7,'blue')+
      rect(92,82,22,95,3,'yellow')+
      `<path d="M102 80 Q58 81 57 52 Q58 33 76 42 Q92 49 102 80 M104 80 Q144 80 151 53 Q153 34 135 42 Q117 49 104 80" fill="none" stroke="${f('yellow')}" stroke-width="13" stroke-linecap="round"/>`+
      ellipse(104,78,13,10,'yellow');
    }
    function rainbow() {
      return `<g fill="none" stroke-linecap="round"><path d="M14 116 A73 73 0 0 1 160 116" stroke="${f('red')}" stroke-width="19"/><path d="M32 116 A55 55 0 0 1 142 116" stroke="${f('yellow')}" stroke-width="18"/><path d="M49 116 A38 38 0 0 1 125 116" stroke="${f('mint')}" stroke-width="17"/><path d="M66 116 A21 21 0 0 1 108 116" stroke="${f('blue')}" stroke-width="17"/></g>`;
    }
    return {bear,car,blocks,puzzle,doll,robot,rings,artkit,gift,rainbow,block,shadow,ellipse,rect,f};
  }
  function render(name, id) {
    const p = 'toy' + id, a = pieces(p);
    return `<svg viewBox="0 0 210 205" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs(p)}${a[name]()}</svg>`;
  }
  function hero(id) {
    const p = 'toy' + id, a = pieces(p);
    return `<svg viewBox="0 0 650 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teddy bear, building blocks, toy car and rainbow">
    ${defs(p)}
    <path d="M86 320 C42 269 54 174 113 110 C174 43 268 28 351 43 C463 28 555 73 591 149 C630 230 602 310 541 344 C437 390 190 382 86 320Z" fill="#ffe28b"/>
    <path d="M103 300 C64 241 95 158 151 110 C220 54 341 49 421 76" fill="none" stroke="#fff2bd" stroke-width="4" stroke-linecap="round"/>
    <g opacity=".9" transform="translate(365 8) rotate(10 90 75) scale(1.35)">${a.rainbow()}</g>
    <ellipse cx="331" cy="351" rx="245" ry="18" fill="#a88b4b" opacity=".22" filter="url(#${p}-shadow)"/>
    <g transform="translate(74 75) rotate(-8 105 110) scale(1.38)">${a.bear()}</g>
    <g transform="translate(368 134) rotate(8 100 100) scale(1.06)">${a.blocks()}</g>
    <g transform="translate(215 221) rotate(-5 105 100) scale(1.13)">${a.car()}</g>
    <g transform="translate(481 277) rotate(12 30 30) scale(.9)">${a.block(0,0,65,'mint','A')}</g>
    <g fill="#2589eb"><path d="M76 88 81 101 94 106 81 111 76 124 71 111 58 106 71 101Z"/><path d="M573 83 577 92 587 96 577 99 573 109 569 99 559 96 569 92Z"/></g>
    <g fill="#ff785c"><circle cx="104" cy="59" r="5"/><circle cx="604" cy="190" r="5"/><path d="M331 24 337 35 349 37 340 45 342 57 331 51 320 57 322 45 313 37 325 35Z"/></g>
    <g fill="#54ba96"><circle cx="54" cy="208" r="4"/><circle cx="595" cy="275" r="4"/></g>
    <g fill="#fff" opacity=".85"><path d="M113 336 Q100 331 104 321 Q108 314 118 319 Q124 306 136 315 Q144 318 145 326 Q157 323 161 334Z"/><path d="M523 139 Q511 136 514 128 Q517 122 526 125 Q530 115 541 119 Q549 121 550 129 Q560 127 563 137Z"/></g>
    </svg>`;
  }
  return {render,hero};
})();

export default ToyArt;
