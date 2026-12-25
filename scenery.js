/* Hand-drawn symbols. Every one stands on y=40 in a 40x40 box. */
const SYM = {
  palm:`<path d="M19 40c0-9 1-15 3-22" stroke="#8a6238" stroke-width="2.6" fill="none"/><g fill="#3f8a45"><path d="M22 18C16 11 9 12 5 18c6-3 11-3 17 0z"/><path d="M22 18c6-7 13-6 16 1-5-3-10-3-16-1z"/><path d="M22 18C20 9 14 5 8 7c7 2 11 5 14 11z"/><path d="M22 18c1-9 7-12 13-10-6 2-10 5-13 10z"/></g><path d="M22 18c-6 1-10 5-11 11 3-5 6-8 11-11zM22 18c6 2 9 6 9 11-2-5-5-8-9-11z" fill="#2f7139"/><circle cx="20" cy="20" r="2" fill="#a5662a"/><circle cx="24" cy="20.500" r="2" fill="#a5662a"/>`,
  areca:`<g stroke="#9a8d70" stroke-width="1.700"><path d="M10 40V15M20 40V8M30 40V17"/></g><g fill="#4c9a4b"><path d="M10 15c-5-3-7-1-8 4 3-3 5-4 8-4zm0 0c5-3 7-1 8 4-3-3-5-4-8-4zm0 0c-3-5-1-8 0-9 1 1 3 4 0 9z"/><path d="M20 8c-5-3-7-1-8 4 3-3 5-4 8-4zm0 0c5-3 7-1 8 4-3-3-5-4-8-4zm0 0c-3-5-1-7 0-8 1 1 3 3 0 8z"/><path d="M30 17c-5-3-7-1-8 4 3-3 5-4 8-4zm0 0c5-3 7-1 8 4-3-3-5-4-8-4zm0 0c-3-5-1-8 0-9 1 1 3 4 0 9z"/></g>`,
  forest:`<path d="M9 40v-9M21 40V28M32 40v-8" stroke="#5d4630" stroke-width="2.500"/><circle cx="9" cy="25" r="8" fill="#2f6e45"/><circle cx="32" cy="26" r="7.500" fill="#357a4c"/><path d="M21 5c9 0 13 7 12 13s-6 11-12 11S9 24 9 18 12 5 21 5z" fill="#21573a"/><path d="M21 5c-6 2-8 7-7 12 3-3 6-3 7-12z" fill="#3b8255"/>`,
  tree:`<path d="M20 40V24" stroke="#765334" stroke-width="3"/><path d="M4 22c0-6 5-8 8-8 1-5 5-7 9-7 5 0 8 3 9 7 4 0 7 3 7 7 0 5-5 6-9 6H12c-4 0-8-1-8-5z" fill="#5c9b4c"/><path d="M12 14c1-5 5-7 9-7-3 3-4 5-4 9-2-2-3-2-5-2z" fill="#7ab75f"/>`,
  coffee:`<path d="M1 40c0-8 4-13 10-13s9 5 9 13z" fill="#2c6b3c"/><path d="M18 40c0-10 5-15 11-15s10 6 10 15z" fill="#3a7f48"/><g fill="#c8342b"><circle cx="8" cy="33" r="1.800"/><circle cx="13" cy="36" r="1.800"/><circle cx="12" cy="31" r="1.500"/><circle cx="26" cy="31" r="1.800"/><circle cx="32" cy="34" r="1.800"/><circle cx="25" cy="36.500" r="1.800"/><circle cx="31" cy="29" r="1.500"/></g>`,
  hill:`<path d="M0 40C5 27 10 18 16 15c6 2 8 9 12 11 4-3 7 6 12 14z" fill="#6f9f5c"/><path d="M16 15c6 2 8 9 12 11-4 1-5 6-9 7 0-6-4-9-3-18z" fill="#578748"/>`,
  ghat:`<path d="M-4 40 10 14l6 7 8-17 9 18 4-4 8 22z" fill="#3f7259"/><path d="m24 4 9 18-5 2-4-5-5 4z" fill="#5b9174"/><path d="M-2 31c8-4 12 1 19-1s13-4 26 0v3c-11-3-18 0-26 1S5 32-2 35z" fill="#fff" opacity=".8"/>`,
  boulder:`<path d="M0 40c1-13 8-20 16-20 5 0 7 4 8 8 3-2 14 0 16 12z" fill="#c08a54"/><path d="M16 20c5 0 7 4 8 8-2 4-1 8 1 12H12c-2-9 0-15 4-20z" fill="#a16f40"/><ellipse cx="17" cy="16" rx="7" ry="5" fill="#d6a56d"/>`,
  paddy:`<path d="M0 40 5 30h30l5 10z" fill="#cbd45f"/><path d="M3 35h34M12 30l-3 10M20 30v10M28 30l3 10" stroke="#8fa63f" stroke-width="1.500"/>`,
  city:`<path d="M2 40V20h9v20z" fill="#8fa3ad"/><path d="M12 40V7h11v33z" fill="#6f8794"/><path d="M24 40V15h13v25z" fill="#a9b8bf"/><g fill="#fbe7a6"><path d="M4 23h2v3H4zM8 23h2v3H8zM4 30h2v3H4zM8 30h2v3H8zM14 11h2.500v3H14zM18.500 11H21v3h-2.500zM14 18h2.500v3H14zM18.500 18H21v3h-2.500zM14 25h2.500v3H14zM18.500 25H21v3h-2.500zM27 19h3v3h-3zM32 19h3v3h-3zM27 27h3v3h-3zM32 27h3v3h-3z"/></g>`,
  lake:`<ellipse cx="20" cy="33" rx="20" ry="7" fill="#5fb0cc"/><path d="M8 31h9M20 34h11M12 36.500h7" stroke="#d9f1f8" stroke-width="1.500"/>`,
  house:`<path d="M6 40V26h28v14z" fill="#f2e4c8"/><path d="M2 27 12 15h16l10 12z" fill="#c4512f"/><path d="M17 40V30h6v10z" fill="#7a4a2a"/>`,
  falls:`<path d="M0 40C2 20 6 6 14 5h12c8 1 12 15 14 35z" fill="#35634a"/><path d="M16 5h8l2 31H14z" fill="#e6f5fa"/><path d="M18 8v26M22 9v24" stroke="#a9d7e6" stroke-width="1.300"/><ellipse cx="20" cy="37" rx="12" ry="3.500" fill="#8accdf"/>`,
  boat:`<path d="M3 29h34l-6 8H9z" fill="#b8402a"/><path d="M19 5v23H7z" fill="#fff"/><path d="M21 9v19h11z" fill="#f5b82e"/><path d="M0 38c5-3 7 2 12 0s7 2 12 0 8 2 16 0v2H0z" fill="#3f98ba"/>`,
  temple:`<path d="M3 40v-5h34v5z" fill="#8a7358"/><path d="M7 35V24h26v11z" fill="#a78c6b"/><path d="M12 24 14 12h12l2 12z" fill="#bda27e"/><path d="M15 12l2-6h6l2 6z" fill="#a78c6b"/><path d="M20 1v5" stroke="#d99a1b" stroke-width="2.500"/><path d="M17 35v-8h6v8z" fill="#4d3b29"/><path d="M12.500 20h15M13.500 16h13M7 28h8M25 28h8" stroke="#7b6447" stroke-width="1.200"/>`,
  fort:`<path d="M0 40l5-9h30l5 9z" fill="#6f9f5c"/><path d="M5 32V19h4v3h4v-3h4v3h6v-3h4v3h4v-3h4v13z" fill="#a58a6a"/><path d="M16 32v-5c0-5 8-5 8 0v5z" fill="#4d3b29"/>`,
  idli:`<path d="M2 26C2 15 10 10 20 10s18 5 18 16c0 5-8 9-18 9S2 31 2 26z" fill="#fffdf5" stroke="#6b4e00" stroke-width="3"/><path d="M6 27c6 4 22 4 28 0" stroke="#6b4e00" stroke-width="2" fill="none"/>`
};
document.getElementById('symbols').innerHTML =
  Object.entries(SYM).map(([k,v])=>`<symbol id="s-${k}" viewBox="0 0 40 40" overflow="visible">${v}</symbol>`).join('');

/* Zones: [ends at km, name, ground colour, symbols] */
const COMMON = [
  [46,'Bengaluru city','#a3a79a',['city','city','tree','house']],
  [100,'Dry fields and granite hills','#b3b45c',['boulder','tree','paddy','hill','lake']],
  [165,'Coconut country','#8cb057',['palm','palm','paddy','house','lake']],
  [205,'Fields and village tanks around Hassan','#a2b95a',['paddy','palm','lake','tree','house']]
];
const ZONES = {
  charmadi:[...COMMON,
    [248,'Rolling farmland to Belur','#8fb158',['paddy','tree','hill','lake','house']],
    [294,'Coffee estates','#4f8147',['coffee','coffee','forest','hill','house']],
    [319,'Charmadi Ghat: hairpins and rainforest','#2d6243',['ghat','forest','falls','forest']],
    [350,'Arecanut and rubber plantations','#5b974c',['areca','areca','forest','house','hill']],
    [385,'Coconut groves by the Netravati','#79ab54',['palm','areca','palm','lake','house']],
    [999,'The coast','#d8c487',['palm','boat','house','palm']]],
  shiradi:[...COMMON,
    [230,'Paddy and first coffee','#7ba552',['paddy','coffee','tree','hill']],
    [250,'Coffee hills around Sakleshpur','#4f8147',['coffee','coffee','hill','forest']],
    [278,'Shiradi Ghat: rainforest and streams','#2d6243',['ghat','forest','falls','forest']],
    [317,'Forest and rubber','#4f8f4a',['forest','areca','areca','house']],
    [350,'Coconut groves by the Netravati','#79ab54',['palm','areca','palm','lake','house']],
    [999,'The coast','#d8c487',['palm','boat','house','palm']]]
};
