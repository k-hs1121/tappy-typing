const originalCat=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 122">
<ellipse cx="74" cy="111" rx="54" ry="6" fill="#f6e6d3"/>
<g fill="#ffb849"><path d="M14 27Q15 39 24 40Q15 41 14 52Q12 41 4 40Q12 39 14 27M127 6Q128 16 135 17Q128 18 127 27Q126 18 118 17Q126 16 127 6M140 32Q141 39 146 40Q141 41 140 48Q139 41 134 40Q139 39 140 32"/></g>
<g stroke="#583928" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="#ffbb65">
<path d="M42 75Q21 111 44 111H104Q126 109 105 73Z"/>
<path d="M30 43Q27 4 38 8Q47 10 57 22Q74 17 90 22Q111 1 115 12Q119 21 116 42C137 76 105 88 74 88C37 88 10 74 30 43Z"/>
<path stroke="none" fill="#f48b48" d="M57 24q6 23 9-2l-9 2M69 22q5 31 10 0zM83 22q4 24 9 2zM26 53q21 5-1 7M27 65q22-3 5 7M120 52q-21 6 1 7M119 64q-21-2-5 8"/>
<path stroke="none" fill="#ff8974" d="M36 33l1-16 12 10M99 27l11-10 1 16"/>
<ellipse cx="73" cy="68" rx="25" ry="15" fill="#fff3d4" stroke="none"/>
<path d="M54 49v4M92 49v4" stroke-width="6"/>
<path d="M69 56l4 3 4-3Z" fill="#583928" stroke-width="2"/>
<path d="M66 62q7 11 14 0" fill="#ff9982"/><path d="M40 61h6m54 0h6" stroke="#ff896c" stroke-width="6"/>
<path d="M31 59L17 57M32 66L19 70M115 59l14-2m-14 9 12 4" stroke-width="2.6"/>
<path fill="#fffdf4" d="M49 87q-3-10 6-10 3-9 12-6 7-7 14 0 10-2 11 6 8 0 7 10Z"/>
<path fill="#8dd1ca" d="M45 85h57q-2 18-18 22v4H63v-4Q48 103 45 85Z"/>
<path d="M58 92h30" stroke="#fff9e9"/>
<path d="M32 92q3-14 16-8 8 6 2 13-10 8-18-5M113 93q-3-14-15-9-8 6-2 13 10 8 17-4" fill="#fff4db"/>
</g></svg>
`;
const prop={
 spoon:'<g transform="rotate(-22 61 94)"><ellipse cx="59" cy="83" rx="11" ry="14" fill="#cee4ef"/><path d="M59 97v16" stroke-width="8"/><path d="M59 97v16" stroke="#b9d2ed" stroke-width="3"/></g><path d="M95 73q13-12 19 0t-15 27L91 104Q71 86 76 76t19-3" fill="#ff8785"/>',
 sun:'<g stroke="#dc8120"><path d="M74 69v45m-23-22h46M57 75l34 34m-34 0 34-34"/><circle cx="74" cy="92" r="16" fill="#ffdc60"/></g><path d="M64 95q-9-6-14 3-9 0-7 9h38q1-10-9-9-2-6-8-3" fill="white"/>',
 bag:'<rect x="62" y="70" width="22" height="17" rx="4" fill="#f8d69c"/><rect x="45" y="78" width="56" height="33" rx="7" fill="#80c2eb"/><path d="M56 80v29m33-29v29"/><path d="M67 86l14 4-4 11-14-4z" fill="#fff1bb"/>',
 clock:'<circle cx="74" cy="92" r="22" fill="#ff8381"/><circle cx="74" cy="92" r="17" fill="#fffbeb"/><path d="M74 80v12l10 4" fill="none"/>',
 phone:'<g transform="rotate(13 74 91)"><rect x="60" y="70" width="28" height="44" rx="6" fill="#9adabd"/><circle cx="67" cy="77" r="2"/><path d="M72 91q-6-7-6 1l8 8 7-7q1-9-9-2" stroke="none" fill="white"/></g><path d="M95 82l8-5m-46 0-5-5m43 17h8"/>',
 heart:'<path d="M74 82C48 56 30 92 74 114C119 90 99 58 74 82Z" fill="#ff848e"/><path d="M54 87q0-6 6-6" stroke="white" fill="none"/>',
 moon:'<path d="M75 71a22 22 0 1 0 21 29q-25 3-21-29" fill="#ffdc76"/><path d="M93 68l4 9 9 3-9 4-4 10-4-10-9-4 9-3Z" fill="#ffb459" stroke-width="2"/>',
 leaf:'<path d="M74 96Q42 100 45 74Q70 69 74 96M74 89Q74 63 101 69Q104 92 74 89" fill="#9fda84"/><path d="M74 102V89l15-11m-15 16L58 84"/><path d="M55 96h38l-5 17H60Z" fill="#ef9b71"/>',
 wave:'<path d="M38 108Q9 86 21 74q13-11 22 13" fill="#ffbc64"/><ellipse cx="29" cy="84" rx="7" ry="6" fill="#ff958c" stroke="none"/><path d="M15 68l-5-4m1 13-7-1M63 90l11-5 12 6v8l-12-4-11 4z" fill="#83d5b6"/>',
 mug:'<ellipse cx="97" cy="94" rx="13" ry="10" fill="white"/><path fill="#86d1be" d="M50 79h47v14q0 20-24 20T50 93Z"/><ellipse cx="73.5" cy="80" rx="23.5" ry="6" fill="#ae724a"/><path d="M69 94q-9-5-7 2l11 9 10-9q0-7-10-2" stroke="none" fill="#fff8e5"/>',
 ice:'<path d="M79 90l9-25h12" fill="none"/><path d="M53 78h41l-5 35H58z" fill="#b6e7ff"/><path d="M61 85l9-2 2 10-9 2zm18 6 8 3-3 9-8-3z" fill="#fff" stroke="#78bfea" stroke-width="2"/>',
 bulb:'<path d="M66 101c-1-9-10-6-9-17 2-21 31-21 33 0 1 11-8 9-9 17Z" fill="#ffe477"/><rect x="65" y="101" width="17" height="10" rx="4" fill="#a0ccdc"/><path d="M74 100V91l-6-5m6 5 6-5m16-4 7-3m-53 3-6-3" fill="none"/>',
 card:'<g transform="rotate(-10 74 90)"><rect x="45" y="75" width="58" height="34" rx="6" fill="#b7b2ed"/><path d="M46 84h56" stroke-width="6"/><rect x="53" y="92" width="10" height="8" stroke-width="2" fill="#ffd587"/></g>',
 question:'<path d="M60 83C57 67 92 66 89 83Q88 89 78 92L77 99H67Q64 90 75 85Q81 80 74 80Q70 80 70 85Z" fill="#87d4f8"/><circle cx="72" cy="108" r="5" fill="#87d4f8"/>',
 note:'<path d="M52 72h43v42l-7-4-7 4-8-4-8 4-6-4-7 4Z" fill="white"/><path d="M62 81h24m-24 8h20m-20 8h14" stroke="#83acb7"/>',
 map:'<path d="M43 78l21-5 20 6 19-6v34l-19 6-20-6-21 5Z" fill="#c7eca3"/><path d="M64 73v33m20-26v32" stroke-width="2"/><path d="M72 101q-20-22 0-26 20 4 0 26" fill="#ff7867"/><circle cx="72" cy="84" r="3" fill="white" stroke="none"/>',
 camera:'<rect x="45" y="80" width="57" height="31" rx="6" fill="#96b5ce"/><circle cx="75" cy="96" r="12" fill="#e4f6ff"/><circle cx="75" cy="96" r="6" fill="#7599ad"/><path d="M51 78h11m32 9h1" stroke-width="5"/>',
 book:'<path d="M39 76Q57 71 74 80Q93 70 109 76V110Q87 108 74 115Q55 107 39 110Z" fill="#76c5b2"/><path d="M74 80v33M50 85l12 2" fill="none"/>'
};
function mascot(art){
 let s=originalCat;
 if(art!=='rice')s=s.slice(0,s.indexOf('<path fill="#fffdf4"'))+prop[art]+s.slice(s.indexOf('<path d="M32 92'));
 if(['sun','heart','wave','mug','leaf','spoon'].includes(art))
  s=s.replace('d="M54 49v4M92 49v4" stroke-width="6"','d="M48 52q6-10 12 0M86 52q6-10 12 0" fill="none" stroke-width="4"');
 if(art==='moon')s=s.replace('M54 49v4M92 49v4','M48 50q6 5 12 0M86 50q6 5 12 0').replace('M66 62q7 11 14 0','M70 63a3 3 0 1 0 6 0a3 3 0 1 0-6 0');
 if(['note','book','bulb'].includes(art))s=s.replace('<path d="M69 56','<g fill="none" stroke-width="2.7"><circle cx="54" cy="51" r="12"/><circle cx="92" cy="51" r="12"/><path d="M66 51q7-5 14 0"/></g><path d="M69 56');
 if(art==='wave')s=s.replace('M32 92q3-14 16-8 8 6 2 13-10 8-18-5','');
 if(['question','phone','map'].includes(art))s=s.replace('M66 62q7 11 14 0','M69 65q4-7 8 0');
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
}
