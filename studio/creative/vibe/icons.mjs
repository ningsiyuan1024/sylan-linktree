const lines={
 Coding:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
 Design:'M4 19l3-10L17 2l5 5-7 10-11 3 6-6M14 5l5 5M10 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
 Image:'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M2 17l5-5 5 5 5-7 5 6M9 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 Gamer:'M8 5h8q4 0 5 6l1 6c.5 4-3 5-5 2l-2-3H9l-2 3c-2 3-5.5 2-5-2l1-6q1-6 5-6M6 11h4M8 9v4M15 12h.4M18 10h.4',
 search:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 book:'M5 4q0-2 2-2h10q2 0 2 2v17l-7-4-7 4z',gallery:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 down:'M6 9l6 6 6-6',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',menu:'M3 5h18M3 12h18M3 19h18',x:'M5 5l14 14M5 19L19 5',
 copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2M15 5V4q0-2-2-2H4q-2 0-2 2v9q0 2 2 2h1',
 prompt:'M3 6l6 6-6 6M12 18h9',link:'M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-3 3M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l3-3',
 play:'M6 4v16l14-8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
 moon:'M21 14A9.4 9.4 0 0 1 10 3a9.5 9.5 0 1 0 11 11z',
 sliders:'M3 7h5M12 7h9M3 17h9M16 17h5M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 split:'M3 4h18v16H3zM11 4v16M6 8h2M6 12h2',scroll:'M4 7V4h16v3M4 17v3h16v-3M8 13l4 3 4-3M8 8l4 3 4-3',
 vinyl:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 12a7 7 0 0 1 7-7',
 layers:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',compare:'M9 5H3v14h6M15 5h6v14h-6M12 2v20',stretch:'M7 4h10v16H7zM3 6v12M21 6v12',crop:'M6 2v16h16M2 6h16v16',
 expand:'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5',target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M2 12h5m10 0h5M12 2v5m0 10v5',reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',txt:'M4 8V4h16v4M12 4v16M8 20h8',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5M12 7v.6'}
export const icon=(key,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(key)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(lines[key]||lines.gallery)+'"/></svg>'
export function sym(t){return icon(({C101:'sliders',C102:'split',C103:'scroll',C1:'vinyl',C2:'layers',C3:'compare',C4:'stretch',C5:'Image',C6:'expand',C7:'search',C8:'crop',C9:'target',C10:'split',C12:'layers',C13:'split',C14:'compare',C16:'split',D101:'txt',D102:'sliders',D103:'compare'})[t.id]||({C:'gallery',G:'Gamer',I:'Image',D:'Design'})[t.id[0]],16)}