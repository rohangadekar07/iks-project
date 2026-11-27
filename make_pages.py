from pathlib import Path
from xml.sax.saxutils import escape

OUT = Path('/mnt/data/swarajya-site/assets')
OUT.mkdir(parents=True, exist_ok=True)

pages = [
  {
   'title':'The geography of Swarajya', 'eyebrow':'Plate I · Terrain & movement', 'left':[
    'The Sahyadri ridge, the Konkan coast and the inland plateau',
    'created distinct theatres of movement. A fort could watch a',
    'pass, shelter a garrison, store provisions and anchor a district.',
    'The landscape mattered as much as the masonry.'
   ], 'rightTitle':'A country read through its passes', 'kind':'terrain',
   'note':'A schematic reading of terrain, not a period route map.'
  },
  {
   'title':'Forts as working institutions', 'eyebrow':'Plate II · Defence & command', 'left':[
    'A stronghold was not simply a stone wall. Its usefulness depended',
    'on guards, gates, stores, accounts, local authority and reliable',
    'links to the surrounding countryside. Fort officers shared duties',
    'so that no single official held unchecked control.'
   ], 'rightTitle':'Gate · store · garrison · record', 'kind':'fort',
   'note':'Administrative structure described in later source-based accounts.'
  },
  {
   'title':'Bahirji Naik: memory & evidence', 'eyebrow':'Plate III · Intelligence tradition', 'left':[
    'Surendranath Sen identifies Bahirji Naik Jadhav as the chief of',
    'Shivaji’s spies, citing the Chitnis and Sabhasad narratives.',
    'This is an important historical tradition, but not a surviving',
    'personal dossier or a verified list of secret missions.'
   ], 'rightTitle':'A name preserved in narrative', 'kind':'spy',
   'note':'Tradition recorded by later writers; details require caution.'
  },
  {
   'title':'Scouts, informants & couriers', 'eyebrow':'Plate IV · People in the network', 'left':[
    'Observation, local knowledge and the movement of reports could',
    'involve different people. The Persian term harkara is well known',
    'in Mughal administration as a news carrier and sometimes informer;',
    'its use as a fixed Maratha office must not be assumed.'
   ], 'rightTitle':'Many tasks, uneven records', 'kind':'messenger',
   'note':'Functional categories; not a reconstructed official roster.'
  },
  {
   'title':'Letters & reports', 'eyebrow':'Plate V · Written information', 'left':[
    'Persian akhbarat could be news letters or manuscript reports of',
    'events at a royal court or camp. Such reports were not necessarily',
    'ciphered or secret. A letter’s language, seal and route depended',
    'on its sender, recipient and administrative purpose.'
   ], 'rightTitle':'The report as a historical object', 'kind':'letter',
   'note':'Akhbarat is documented in the Persian source collection.'
  },
  {
   'title':'The journey of a message', 'eyebrow':'Plate VI · Illustrative reconstruction', 'left':[
    'A scout observes movement; a report is memorised or written; a',
    'trusted intermediary carries it; an authority receives and weighs',
    'it before deciding what to do. This sequence explains a possible',
    'process, not a documented journey between two named forts.'
   ], 'rightTitle':'A hypothetical transmission', 'kind':'route',
   'note':'Illustrative model — no historic route or travel time is claimed.'
  },
  {
   'title':'The fort office', 'eyebrow':'Plate VII · Administration', 'left':[
    'Sabhasad’s account, discussed by Surendranath Sen, describes a',
    'Havaldar, Sabnis and Sarnobat working together. A Karkhanis',
    'looked after stores and associated accounts. The arrangement',
    'linked physical security to administrative oversight.'
   ], 'rightTitle':'Shared responsibility', 'kind':'hierarchy',
   'note':'A source-based diagram of duties; local practice could vary.'
  },
  {
   'title':'Three moments under pressure', 'eyebrow':'Plate VIII · Case studies', 'left':[
    'Pratapgad, the Pune raid on Shaista Khan and the Agra episode',
    'show different information problems: terrain and negotiation,',
    'movement inside an enemy camp, and surveillance after a political',
    'detention. The surviving evidence differs in quality and proximity.'
   ], 'rightTitle':'Events, sources & uncertainty', 'kind':'cases',
   'note':'The case studies do not prove one uniform intelligence method.'
  },
  {
   'title':'What the evidence allows', 'eyebrow':'Plate IX · Findings', 'left':[
    'The records point to a state that valued reports, trusted agents,',
    'fort discipline and written orders. They do not preserve a complete',
    'diagram of a single central spy service, a universal signal code',
    'or a verified network of fixed courier routes.'
   ], 'rightTitle':'Reconstruct carefully', 'kind':'archive',
   'note':'The archive is rich, but fragmentary.'
  },
]

def lines_text(lines, x, y, size=25, leading=1.58, fill='#514331'):
    return '<text x="%s" y="%s" class="body" font-size="%s" fill="%s">%s</text>' % (
      x,y,size,fill,''.join(f'<tspan x="{x}" dy="{0 if i==0 else leading*size}">{escape(line)}</tspan>' for i,line in enumerate(lines)))

def illustration(kind):
    if kind == 'terrain':
        return '''
        <path d="M880 820 Q1010 600 1110 695 T1325 640 T1500 700 T1700 610 L1700 920 L880 920Z" fill="#b8ad8d" opacity=".44"/>
        <path d="M880 840 Q1010 590 1140 680 Q1240 540 1340 640 Q1470 530 1585 640 Q1640 575 1700 600" class="inkline"/>
        <path d="M910 880 Q1050 700 1170 760 T1410 740 T1690 700" class="fine"/>
        <path d="M1030 800 l45 -74 44 74 M1145 740 l52 -85 51 85 M1270 720 l50 -77 42 77" class="fine"/>
        <path d="M1020 685 Q1060 650 1100 685 L1100 720 L1020 720Z" class="washshape"/>
        <path d="M1290 635 Q1340 590 1390 635 L1390 672 L1290 672Z" class="washshape"/>
        <path d="M1420 690 Q1460 650 1500 690 L1500 720 L1420 720Z" class="washshape"/>
        <path d="M980 890 Q1240 810 1470 860 T1700 825" class="route-line"/>
        <circle cx="1110" cy="830" r="7" fill="#9a6a3e"/><circle cx="1450" cy="850" r="7" fill="#9a6a3e"/>
        <g transform="translate(1500 300)"><path d="M0 0v160 M0 2 l95 30 -95 32Z" class="inkline"/><path d="M-15 160 H30" class="fine"/></g>
        <text x="1512" y="492" class="small">N</text>
        '''
    if kind == 'fort':
        return '''
        <path d="M900 870 L930 720 L1000 690 L1040 540 L1130 505 L1160 390 L1250 430 L1290 560 L1400 530 L1440 640 L1530 600 L1590 740 L1700 760 L1700 930 L900 930Z" fill="#b8aa88" opacity=".45"/>
        <path d="M930 760 L990 700 L1040 700 L1080 625 L1160 625 L1200 545 L1290 545 L1320 620 L1410 620 L1450 690 L1560 690 L1600 760 L1690 770" class="inkline"/>
        <path d="M1020 700 V640 H1070 V700 M1160 625 V570 H1210 V625 M1320 620 V555 H1370 V620 M1490 690 V625 H1545 V690" class="fine"/>
        <path d="M1080 625 L1092 594 L1105 625 M1200 545 L1215 514 L1230 545 M1450 690 L1462 659 L1475 690" class="fine"/>
        <path d="M1240 930 V815 Q1240 755 1290 755 Q1340 755 1340 815 V930" class="inkline"/>
        <path d="M985 820 H1650 M1110 770 H1540" class="fine"/>
        <g transform="translate(930 350)"><path d="M0 0 V260 M0 30 H170 M0 260 H170" class="fine"/><path d="M20 55 h130 M20 95 h130 M20 135 h130 M20 175 h130" class="fine"/><text x="0" y="300" class="small">Rampart / gate / store</text></g>
        '''
    if kind == 'spy':
        return '''
        <path d="M1000 890 Q1120 720 1215 800 Q1310 700 1400 800 Q1500 690 1640 830" class="fine"/>
        <path d="M1080 830 Q1120 780 1160 830 L1160 910 H1080Z" fill="#a88a5b" opacity=".35"/>
        <path d="M1220 620 Q1250 570 1300 600 Q1340 625 1320 690 L1305 740 Q1270 770 1235 730Z" fill="#c5ad83" opacity=".5" class="inkline"/>
        <path d="M1230 670 Q1275 695 1320 665 M1250 735 Q1290 770 1320 735" class="inkline"/>
        <path d="M1250 600 Q1270 545 1320 585 L1340 620 Q1300 605 1250 620Z" fill="#8f4730" opacity=".6" class="fine"/>
        <path d="M1270 765 L1220 860 L1200 970 M1305 760 L1370 860 L1400 970" class="inkline"/>
        <path d="M1200 850 L1150 895 M1370 850 L1430 885" class="fine"/>
        <path d="M1450 460 L1510 440 L1565 465 L1535 495 L1470 490Z" fill="#cdbb94" class="fine"/>
        <path d="M1460 465 L1535 485" class="fine"/>
        <text x="1460" y="540" class="small">Observation / memory</text>
        '''
    if kind == 'messenger':
        return '''
        <path d="M930 920 Q1040 760 1160 820 T1400 760 T1690 800" class="fine"/>
        <path d="M1110 720 Q1150 665 1205 690 Q1240 720 1225 780 L1185 830 L1130 815Z" fill="#b89b6e" opacity=".48" class="inkline"/>
        <path d="M1142 695 Q1170 640 1225 680 L1245 720 Q1190 705 1142 720Z" fill="#98553b" opacity=".72" class="fine"/>
        <path d="M1160 820 L1115 900 L1080 975 M1205 815 L1260 890 L1300 965" class="inkline"/>
        <path d="M1125 890 L1075 915 M1260 890 L1315 900" class="fine"/>
        <path d="M1185 730 L1255 770 L1320 750" class="inkline"/>
        <rect x="1270" y="742" width="90" height="66" rx="5" fill="#e4d3aa" stroke="#514331" stroke-width="3" transform="rotate(10 1315 775)"/>
        <path d="M1290 752 L1318 775 L1343 758" class="fine"/>
        <path d="M980 600 Q1050 520 1120 600 M1000 625 Q1050 565 1100 625" class="fine"/>
        <text x="980" y="680" class="small">Road through the ghats</text>
        '''
    if kind == 'letter':
        return '''
        <g transform="translate(1030 520) rotate(-6)">
          <rect x="0" y="0" width="500" height="330" rx="7" fill="#e8d9b7" stroke="#64543a" stroke-width="3"/>
          <path d="M5 8 L250 190 L495 8 M5 322 L190 175 M495 322 L310 175" class="fine"/>
          <path d="M80 95 H420 M80 130 H390 M80 165 H410 M80 200 H360" class="fine"/>
          <circle cx="250" cy="245" r="47" fill="#9d5838" opacity=".72" stroke="#67412b" stroke-width="3"/>
          <path d="M225 245 l25 -25 25 25 -25 25Z" fill="none" stroke="#f0ddba" stroke-width="3"/>
        </g>
        <path d="M960 900 Q1090 810 1200 900" class="fine"/>
        <path d="M1540 420 Q1600 380 1660 420" class="fine"/>
        <text x="1005" y="930" class="small">Seal, paper, bearer</text>
        '''
    if kind == 'route':
        return '''
        <path d="M940 770 Q1030 630 1120 700 T1320 650 T1490 710 T1680 620" class="route-line"/>
        <circle cx="980" cy="730" r="28" fill="#9a6a3e" opacity=".3"/><circle cx="980" cy="730" r="8" fill="#9a6a3e"/>
        <circle cx="1655" cy="635" r="28" fill="#9a6a3e" opacity=".3"/><circle cx="1655" cy="635" r="8" fill="#9a6a3e"/>
        <path d="M1010 730 Q1100 650 1180 690 Q1260 725 1330 660 Q1400 610 1490 695" class="fine"/>
        <g transform="translate(1240 470)"><rect width="120" height="80" rx="4" fill="#e8d9b7" stroke="#514331" stroke-width="3"/><path d="M5 8 L60 48 L115 8" class="fine"/><circle cx="60" cy="62" r="8" fill="#9a6a3e"/></g>
        <text x="920" y="830" class="small">Origin</text><text x="1590" y="700" class="small">Receiving office</text>
        <path d="M1140 900 H1540" class="fine"/><path d="M1140 900 l18 -9 v18Z M1540 900 l-18 -9 v18Z" class="fine"/>
        <text x="1275" y="940" class="small">Sequence, not a verified itinerary</text>
        '''
    if kind == 'hierarchy':
        return '''
        <g fill="#e5d4b3" stroke="#5e4d34" stroke-width="3">
          <rect x="1210" y="410" width="250" height="90" rx="6"/>
          <rect x="950" y="620" width="210" height="90" rx="6"/>
          <rect x="1210" y="620" width="210" height="90" rx="6"/>
          <rect x="1470" y="620" width="210" height="90" rx="6"/>
          <rect x="1210" y="820" width="250" height="90" rx="6"/>
        </g>
        <g class="small" text-anchor="middle"><text x="1335" y="465">Fort command</text><text x="1055" y="675">Havaldar</text><text x="1315" y="675">Sabnis</text><text x="1575" y="675">Sarnobat</text><text x="1335" y="875">Karkhanis · stores</text></g>
        <g class="inkline"><path d="M1335 500 V560 H1055 V620 M1335 560 H1315 V620 M1335 560 H1575 V620 M1315 710 V820"/><path d="M1055 710 V770 H1335 V820 M1575 710 V770 H1335"/></g>
        <text x="960" y="970" class="small">Shared responsibility · cross-checks · records</text>
        '''
    if kind == 'cases':
        return '''
        <path d="M900 850 Q1000 680 1110 760 T1350 710 T1680 760" class="fine"/>
        <path d="M950 800 L1000 690 L1060 680 L1100 600 L1165 630 L1190 790" class="inkline"/>
        <path d="M1005 690 H1060 V650 H1100 M1100 600 V565 H1140 V630" class="fine"/>
        <g transform="translate(1270 450)"><rect x="0" y="0" width="300" height="220" rx="4" fill="#e9d9b8" stroke="#615039" stroke-width="3"/><path d="M24 45 H275 M24 80 H245 M24 115 H265 M24 150 H230" class="fine"/><circle cx="150" cy="188" r="17" fill="#9d5838" opacity=".7"/></g>
        <path d="M1390 740 L1460 830 L1530 830" class="inkline"/><path d="M1460 830 l-13 -10 v20Z" fill="#514331"/>
        <text x="950" y="930" class="small">Terrain & negotiation</text><text x="1450" y="890" class="small">Court papers & surveillance</text>
        '''
    return '''
      <g transform="translate(1000 460)"><rect x="0" y="0" width="520" height="380" rx="5" fill="#e8d9b7" stroke="#615039" stroke-width="3"/><path d="M25 55 H490 M25 95 H450 M25 135 H478 M25 175 H430 M25 215 H470 M25 255 H445" class="fine"/><path d="M55 315 H330" class="inkline"/><circle cx="430" cy="320" r="35" fill="none" stroke="#9a6a3e" stroke-width="3"/></g>
      <path d="M930 900 Q1180 820 1400 900 T1700 860" class="fine"/>
      <text x="1070" y="950" class="small">Primary records · later chronicles · modern scholarship</text>
    '''

for idx,p in enumerate(pages,1):
    title=escape(p['title']); eye=escape(p['eyebrow']); rt=escape(p['rightTitle']); note=escape(p['note'])
    leftlines=lines_text(p['left'],150,430,27,1.6)
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="1760" height="1240" viewBox="0 0 1760 1240">
      <defs>
        <linearGradient id="paper" x1="0" y1="0" x2="0.8" y2="1"><stop stop-color="#f5edda"/><stop offset=".55" stop-color="#eee2ca"/><stop offset="1" stop-color="#e4d5b8"/></linearGradient>
        <linearGradient id="gutter" x1="0" x2="1"><stop stop-color="#7b6243" stop-opacity="0"/><stop offset=".48" stop-color="#6d5438" stop-opacity=".24"/><stop offset=".52" stop-color="#6d5438" stop-opacity=".24"/><stop offset="1" stop-color="#7b6243" stop-opacity="0"/></linearGradient>
        <pattern id="grain" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="4" cy="10" r=".8" fill="#9b8157" opacity=".16"/><circle cx="26" cy="24" r=".7" fill="#9b8157" opacity=".13"/><path d="M9 30 l6 -1" stroke="#9b8157" stroke-width=".5" opacity=".12"/></pattern>
        <style>
          .serif{{font-family:Georgia,'Times New Roman',serif}} .eyebrow{{font:18px Georgia,serif;letter-spacing:5px;fill:#8e6a43;text-transform:uppercase}}
          .head{{font:48px Georgia,serif;fill:#30281f}} .body{{font-family:Georgia,'Times New Roman',serif;letter-spacing:.4px}}
          .small{{font:19px Georgia,serif;fill:#876846;letter-spacing:2px}}
          .fine{{fill:none;stroke:#756044;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:.8}}
          .inkline{{fill:none;stroke:#514331;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}}
          .washshape{{fill:#c0aa7c;stroke:#5f5037;stroke-width:3;opacity:.55}}
          .route-line{{fill:none;stroke:#a04f34;stroke-width:4;stroke-dasharray:12 12;stroke-linecap:round;opacity:.8}}
        </style>
      </defs>
      <rect x="0" y="0" width="1760" height="1240" fill="none"/>
      <path d="M74 90 Q95 65 140 70 H858 Q890 82 888 125 V1110 Q885 1160 840 1165 H115 Q72 1157 72 1110Z" fill="#6b5133" opacity=".16" transform="translate(8 12)"/>
      <path d="M74 75 Q95 53 140 58 H855 Q890 70 888 112 V1105 Q885 1154 840 1158 H115 Q72 1150 72 1105Z" fill="url(#paper)" stroke="#b9a27b" stroke-width="3"/>
      <path d="M905 75 Q930 53 970 58 H1620 Q1675 58 1686 105 V1105 Q1680 1150 1638 1158 H950 Q905 1152 905 1105Z" fill="url(#paper)" stroke="#b9a27b" stroke-width="3"/>
      <path d="M74 75 Q95 53 140 58 H855 Q890 70 888 112 V1105 Q885 1154 840 1158 H115 Q72 1150 72 1105Z" fill="url(#grain)" opacity=".6"/>
      <path d="M905 75 Q930 53 970 58 H1620 Q1675 58 1686 105 V1105 Q1680 1150 1638 1158 H950 Q905 1152 905 1105Z" fill="url(#grain)" opacity=".6"/>
      <path d="M880 68 Q900 620 880 1155" stroke="#836c48" stroke-width="10" opacity=".18" fill="none"/>
      <path d="M894 68 Q900 620 894 1155" stroke="url(#gutter)" stroke-width="30" fill="none"/>
      <path d="M110 115 H830 M950 115 H1640" stroke="#aa9169" stroke-width="1.5" opacity=".65"/>
      <path d="M110 1098 H830 M950 1098 H1640" stroke="#aa9169" stroke-width="1.5" opacity=".65"/>
      <text x="142" y="160" class="eyebrow serif">{eye}</text>
      <text x="142" y="275" class="head serif">{title}</text>
      <path d="M145 320 H730" stroke="#aa9169" stroke-width="2"/>
      {leftlines}
      <text x="145" y="1005" class="small">FIELD NOTE  /  {idx:02d}</text>
      <text x="950" y="160" class="eyebrow serif">ARCHIVE PLATE  /  {idx:02d}</text>
      <text x="950" y="245" class="head serif" font-size="38">{rt}</text>
      <path d="M950 280 H1640" stroke="#aa9169" stroke-width="2"/>
      {illustration(p['kind'])}
      <text x="950" y="1045" class="small">{note}</text>
      <text x="825" y="1130" class="small" text-anchor="end">{idx*2-1}</text>
      <text x="935" y="1130" class="small">{idx*2}</text>
      <g fill="none" stroke="#9a6a3e" stroke-width="2" opacity=".65"><path d="M125 88 l22 0 l0 22 M1635 88 h-22 v22 M125 1125 h22 v-22 M1635 1125 h-22 v-22"/></g>
    </svg>'''
    (OUT/f'plate-{idx:02d}.svg').write_text(svg, encoding='utf-8')
print(f'Generated {len(pages)} SVG spreads in {OUT}')
