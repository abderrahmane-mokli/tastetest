export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
  plus:'M12 5v14M5 12h14', arrow:'M5 12h14m-6-6 6 6-6 6',
  undo:'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12',
  x:'M6 6l12 12M18 6 6 18', check:'m5 12 4 4L19 6',
  sliders:'M4 7h16M4 17h16M8 4v6m8 4v6',
  share:'M12 15V3m-5 5 5-5 5 5M5 13v7h14v-7',
  chart:'M5 19V9m7 10V5m7 14v-7',
  spark:'m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z'
};
export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
export function steps(view) {
  const index = ['setup','compare','results'].indexOf(view);
  return `<nav class="steps" aria-label="Ranking progress">${['Set up','Compare','Results'].map((s,i) =>
    `<span class="step ${i === index ? 'current' : i < index ? 'done' : ''}" ${i === index ? 'aria-current="step"' : ''}><b>${i < index ? icon('check') : '0'+(i+1)}</b><span>${s}</span></span>`).join('<i class="step-line"></i>')}</nav>`;
}
export function art() {
  return `<svg class="guide-art" viewBox="0 0 340 215" role="img" aria-label="Two overlapping comparison cards">
    <defs><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#8bb9a6"/></pattern></defs>
    <rect width="340" height="215" fill="url(#dots)" opacity=".55"/>
    <g transform="translate(72 30) rotate(-12 62 75)">
      <rect x="3" y="5" width="112" height="145" rx="13" fill="#174d40" opacity=".12"/>
      <rect width="112" height="145" rx="13" fill="#f9f8ed" stroke="#285b4a" stroke-width="1.5"/>
      <circle cx="56" cy="53" r="27" fill="#b7d9c2" stroke="#285b4a" stroke-width="1.5"/>
      <path d="M30 53h52M56 27v52M37 34l38 38M75 34 37 72" stroke="#285b4a" stroke-width="1.2"/>
      <path d="M25 103h62M36 114h40" stroke="#799387" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(158 40) rotate(12 62 75)">
      <rect x="3" y="5" width="112" height="145" rx="13" fill="#174d40" opacity=".12"/>
      <rect width="112" height="145" rx="13" fill="#285b4a" stroke="#174d40" stroke-width="1.5"/>
      <path d="m56 23 29 52H27Z" fill="#f3c883"/>
      <path d="M25 103h62M36 114h40" stroke="#a2c6b4" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path d="m294 34 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#a56826"/>
  </svg>`;
}
