import { useRef, useState } from "react";

type IconName = "bolt" | "layers" | "schema" | "book" | "plus" | "minus" | "reset" | "arrow" | "info" | "grid" | "chevron" | "search" | "shield" | "menu";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    schema: <><rect x="9" y="3" width="6" height="5" rx="1"/><path d="M12 8v5M5 16v-3h14v3"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/></>,
    book: <><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    reset: <path d="M4 10a8 8 0 1 1 2 8m-2-8V4m0 6h6"/>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    chevron: <path d="m9 6 6 6-6 6"/>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
    shield: <><path d="m12 22 4-3a10 10 0 0 0 4-8V5l-8-3-8 3v6a10 10 0 0 0 4 8l4 3Z"/><path d="m9 12 2 2 4-4"/></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const parts = [
  { name: "Arrivée réseau", short: "Arrivée réseau", group: "Alimentation & coupure", status: "Configuration type", desc: "Point de raccordement entre la source et le TGBT. L’alimentation peut venir du réseau public basse tension ou d’un transformateur privé HTA/BT.", specs: [["Source", "Réseau BT ou transformateur"], ["Réseau illustré", "400/230 V ~ • 50 Hz"], ["Conducteurs", "L1, L2, L3 et N selon le réseau"]], note: "La mise à la terre et la présence du neutre dépendent du schéma de liaison à la terre (TT, TN ou IT)." },
  { name: "Disjoncteur général", short: "Disjoncteur général", group: "Alimentation & coupure", status: "Équipement principal", desc: "Il commande l’alimentation générale du tableau et protège l’installation en aval contre les surcharges et les courts-circuits. S’il est apte au sectionnement, il permet également d’isoler le tableau de cette source.", specs: [["Repère usuel", "Q0"], ["Type courant", "Disjoncteur de puissance"], ["À vérifier", "In, Icu/Ics et réglages du déclencheur"]], note: "Le pouvoir de coupure doit être adapté au courant de court-circuit présumé au point d’installation." },
  { name: "Mesure & comptage", short: "Mesure & comptage", group: "Mesure & supervision", status: "Selon installation", desc: "Une centrale de mesure supervise les tensions, courants, puissances et énergies. Elle peut s’appuyer sur des transformateurs de courant (TC) et communiquer avec une supervision.", specs: [["Repères usuels", "PM, TC"], ["Grandeurs", "V, A, kW, kWh, cos φ"], ["Communication", "Par exemple Modbus"]], note: "Le comptage de facturation est distinct de la mesure interne d’exploitation." },
  { name: "Protection surtensions", short: "Parafoudre", group: "Protection", status: "Selon installation", desc: "Le parafoudre limite les surtensions transitoires et dérive le courant de choc vers le réseau de terre. Il se raccorde en dérivation, et non en série avec les charges.", specs: [["Repère usuel", "SPD"], ["Types", "Type 1, 2 ou combiné selon étude"], ["Paramètres", "Uc, Up, In / Iimp"]], note: "Le besoin, le type et la protection associée dépendent notamment de l’exposition et des règles applicables à l’installation." },
  { name: "Jeu de barres principal", short: "Jeu de barres", group: "Distribution", status: "Équipement principal", desc: "Ensemble de conducteurs rigides qui répartit la puissance reçue vers les différentes colonnes et leurs départs. Le neutre, lorsqu’il est distribué, possède sa propre barre.", specs: [["Matériaux", "Cuivre ou aluminium"], ["Conducteurs", "L1, L2, L3 et N si distribué"], ["À vérifier", "Courant assigné, Icw et Ipk"]], note: "La barre PE n’est pas une barre active. La séparation et l’identification dépendent de la conception de l’ensemble." },
  { name: "Départs de puissance", short: "Départs de puissance", group: "Distribution", status: "Équipement principal", desc: "Chaque départ alimente une charge ou un tableau divisionnaire. Une protection dédiée (disjoncteur ou fusibles selon le cas) limite les effets d’un défaut sur le circuit.", specs: [["Repères usuels", "QF1, QF2…"], ["Exemples", "CVC, tableau divisionnaire, moteurs"], ["Coordination", "Sélectivité avec l’amont"]], note: "Les protections différentielles, lorsqu’elles sont requises, se choisissent d’après le circuit et le schéma de liaison à la terre." },
  { name: "Auxiliaires de commande", short: "Commande auxiliaire", group: "Mesure & supervision", status: "Selon installation", desc: "Alimentations, protections miniatures, relais et borniers assurent les fonctions de commande, de signalisation et de report d’état sans transporter la puissance des charges.", specs: [["Tension", "24 V DC fréquent ; selon conception"], ["Fonctions", "Commande, alarmes, supervision"], ["Équipements", "Relais, alimentation, automate éventuel"]], note: "Des circuits auxiliaires peuvent rester alimentés par une source indépendante même lorsque la source principale est isolée." },
  { name: "Raccordement des câbles", short: "Sortie des câbles", group: "Distribution", status: "Configuration type", desc: "Zone de jonction entre l’appareillage interne et les conducteurs extérieurs. Elle regroupe, suivant le tableau, des plages de raccordement, des borniers et des supports de câbles.", specs: [["Entrée ou sortie", "Par le haut ou le bas selon modèle"], ["Identification", "Repères de câbles et de circuits"], ["À vérifier", "Sections, rayon de courbure, fixation"]], note: "Les compartiments et chemins de câbles doivent être adaptés au mode de séparation et aux accès prévus." },
  { name: "Barre de terre (PE)", short: "Barre de terre (PE)", group: "Protection", status: "Équipement principal", desc: "La barre PE rassemble les conducteurs de protection et relie les masses métalliques du tableau au circuit de protection de l’installation.", specs: [["Repère", "PE"], ["Identification", "Vert / jaune pour les conducteurs isolés"], ["Rôle", "Continuité du circuit de protection"]], note: "La barre PE ne remplace pas le neutre. Le traitement d’un éventuel PEN relève du schéma de liaison à la terre." },
  { name: "Enveloppe & cloisonnement", short: "Enveloppe & châssis", group: "Structure", status: "Équipement principal", desc: "L’enveloppe protège contre l’accès aux parties dangereuses et contre les influences externes. Le châssis porte les appareils ; cloisons et écrans peuvent séparer les zones fonctionnelles.", specs: [["Enveloppe", "Indices de protection IP et IK"], ["Séparation", "Formes 1 à 4 selon conception"], ["Thermique", "Échauffement et ventilation vérifiés"]], note: "Le dessin est présenté sans portes pour montrer l’intérieur. Les écrans, capots et portes font partie de la protection de l’ensemble." },
  { name: "Source de secours & inverseur", short: "Source de secours", group: "Alimentation & coupure", status: "Option · hors coupe", desc: "Un inverseur peut transférer les charges entre le réseau normal et un groupe électrogène ou une autre source suivant l’architecture. Une ASI peut maintenir certains circuits sans coupure dans les limites de son autonomie.", specs: [["Repère fréquent", "ATS pour un inverseur automatique"], ["Sources", "Normale / remplacement"], ["À vérifier", "Interverrouillage et gestion du neutre"]], note: "Une source de secours et une source principale ne sont pas supposées fonctionner en parallèle sur un inverseur standard." },
  { name: "Compensation & qualité d’énergie", short: "Compensation", group: "Distribution", status: "Option · hors coupe", desc: "Une batterie de condensateurs peut compenser la puissance réactive. Des filtres, passifs ou actifs, peuvent traiter certains problèmes d’harmoniques, après étude.", specs: [["Compensation", "kvar"], ["Critères", "Facteur de puissance, THD"], ["Raccordement", "Départ dédié selon conception"]], note: "La présence d’harmoniques peut imposer des dispositions spécifiques, notamment pour éviter les résonances." },
  { name: "Couplage de jeux de barres", short: "Couplage", group: "Distribution", status: "Option · hors coupe", desc: "Un appareil de couplage permet de relier ou de séparer deux sections de barres pour exploiter plusieurs arrivées ou faciliter la maintenance selon une architecture définie.", specs: [["Architecture", "Deux sections de distribution"], ["État", "Normalement ouvert ou fermé selon étude"], ["Fonctions", "Coupure, verrouillage, supervision"]], note: "L’exploitation tient compte des contributions de toutes les sources au courant de court-circuit." },
  { name: "Surveillance des défauts d’isolement", short: "Contrôle d’isolement", group: "Protection", status: "Selon le réseau · hors coupe", desc: "En schéma IT, un contrôleur permanent d’isolement (CPI) signale le premier défaut d’isolement. D’autres dispositifs de surveillance ou de protection sont employés selon le réseau et l’usage.", specs: [["Repère", "CPI / IMD"], ["Réseau typique", "IT"], ["Fonctions", "Alarme, localisation éventuelle"]], note: "La surveillance d’isolement et la protection différentielle n’ont pas le même rôle." },
];

const number = (index: number) => String(index + 1).padStart(2, "0");
const dark = "#0b1628";
const signals = ["#b77a54", "#c79965", "#9f6a49", "#589fce"];
const annotations = [
  [1, 76, 319, 180, 236], [2, 140, 333, 251, 237], [3, 204, 274, 280, 234],
  [0, 271, 290, 326, 235], [8, 348, 294, 357, 235],
  [4, 59, 460, 110, 583], [5, 120, 553, 161, 610], [6, 181, 576, 285, 633],
  [7, 242, 544, 336, 594], [9, 346, 616, 377, 628],
];

function Breaker({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {[10, 26, 42, 58].map(i => <g key={i}><path d={`M${i} -13v83`} stroke="#152637" strokeWidth="10"/><path d={`M${i} -12v15m0 56v13`} stroke="#a67d59" strokeWidth="4"/></g>)}
    <rect x="3" y="2" width="70" height="64" rx="4" fill="#162436" stroke="#07111d" strokeWidth="2"/>
    <path d="M1 3 5 0h64v58H1Z" fill="url(#device)" stroke="#7e98ab"/>
    <path d="M3 12h64M3 47h64" stroke="#263c50" strokeWidth="2"/>
    <rect x="23" y="17" width="24" height="26" rx="2" fill="#152333" stroke="#a6b7c4"/>
    <path d="M28 24h14v11H28z" fill="#b3c5d1" stroke="#394c5c"/><path d="M29 24h12" stroke="#ecf4f7"/>
    <rect x="7" y="20" width="10" height="3" rx="1" fill="#d5e0e8"/>
    <rect x="51" y="36" width="11" height="4" rx="1" fill="#ba815d"/>
    {[10, 26, 42, 58].map(i => <g key={i} fill="#b2c3ce" stroke="#273a4b"><circle cx={i} cy="7" r="2.6"/><circle cx={i} cy="53" r="2.6"/></g>)}
  </g>;
}

function Modules({ x, y, count, light = false }: { x: number; y: number; count: number; light?: boolean }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x="-5" y="8" width={count * 19 + 8} height="19" rx="1" fill="#a2b3bf" stroke="#263b4d"/>
    {Array.from({ length: count }, (_, i) => <g key={i} transform={`translate(${i * 19} 0)`}>
      <rect width="18" height="35" rx="1.5" fill={light ? "#b9cbd5" : "url(#device)"} stroke="#182d40"/>
      <path d="M2 8h14M2 26h14" stroke="#405669"/>
      <circle cx="9" cy="4" r="1.5" fill="#263c50"/><circle cx="9" cy="31" r="1.5" fill="#263c50"/>
      <rect x="5" y="12" width="8" height="10" rx="1.5" fill={light ? (i % 3 === 0 ? "#44b9d9" : "#3d6a7d") : "#243848"}/>
      <path d="M6 15h6" stroke="#d1dfe5"/>
    </g>)}
  </g>;
}

function Cabinet() {
  return <g>
    <ellipse cx="456" cy="411" rx="231" ry="34" fill="#060c17" opacity=".7"/>
    <path d="M247 59 282 36H620l38 23-27 24H249Z" fill="url(#roof)" stroke="#758da0"/>
    <path d="m630 66 28-7v310l-28 22Z" fill="url(#side)" stroke="#536d83" strokeWidth="1.5"/>
    <path d="m637 85 14-6v278l-14 12Z" fill="#23394c" stroke="#627b8f"/>
    {Array.from({length: 10}, (_, i) => <path key={i} d={`m641 ${103+i*5} 7-3`} stroke="#101f2e" strokeWidth="2"/>)}
    <path d="M246 60h385v330H246Z" fill="url(#frame)" stroke="#a0b4c1" strokeWidth="1.5"/>
    <path d="M255 75h366v303H255Z" fill="#192b3d" stroke="#09141f" strokeWidth="3"/>
    {[{ x: 257, w: 125 }, { x: 389, w: 96 }, { x: 492, w: 127 }].map(({x,w}) => <g key={x}>
      <rect x={x} y="78" width={w} height="297" fill="url(#panel)" stroke="#41596e"/>
      <rect x={x+4} y="89" width={w-8} height="277" fill="url(#slots)" opacity=".35"/>
      <path d={`M${x+4} 96h${w-8}m-${w-8} 234h${w-8}`} stroke="#748fa3" opacity=".55"/>
    </g>)}
    <g fill="none" strokeLinecap="round">
      {signals.map((c,i) => <g key={c}>
        <path d={`M${277+i*13} 332v-16q0-11 ${13+i*2} -25l${9+i} -10v-73M${299+i*16} 152v-20q0-15 12-17h${114-i*6}M${509+i*23} 110v26m0 45v23m0 46v20m0 32v54`} stroke="#101c2b" strokeWidth="8"/>
        <path d={`M${277+i*13} 332v-16q0-11 ${13+i*2} -25l${9+i} -10v-73M${299+i*16} 152v-20q0-15 12-17h${114-i*6}M${509+i*23} 110v26m0 45v23m0 46v20m0 32v54`} stroke={c} strokeWidth="4"/>
      </g>)}
      <path d="M271 248v77q0 26 21 30h274" stroke="#497e72" strokeWidth="4"/>
      <path d="M362 214v50q0 12 12 12h29m78-8h27m61 15h33v65" stroke="#62b8d1" strokeWidth="2"/>
    </g>
    {[0,1,2,3].map(i => <g key={i}>
      <rect x={399 + i * 18} y="101" width="9" height="236" rx="1" fill={i === 3 ? "url(#neutral)" : "url(#copper)"} stroke="#162838"/>
      <path d={`M${401+i*18} 104v230`} stroke={i === 3 ? "#aadbf3" : "#efc69a"} opacity=".65"/>
      {[114,153,196,235,278,321].map(y => <circle key={y} cx={404+i*18} cy={y} r="2.3" fill="#d3dbe0" stroke="#584a42"/>)}
    </g>)}
    {[128,226,309].map(y => <g key={y}><rect x="394" y={y} width="82" height="8" rx="2" fill="#31495c" stroke="#648094"/><path d={`M398 ${y+2}h73`} stroke="#7993a6" opacity=".6"/></g>)}
    <rect x="275" y="103" width="91" height="126" rx="3" fill="none" stroke="#8ba1b2" strokeDasharray="3 5" opacity=".45"/>
    <Breaker x={286} y={154} />
    <g transform="translate(313 235)">
      <rect width="54" height="42" rx="3" fill="#7892a4" stroke="#111f2d" strokeWidth="2"/>
      <rect x="6" y="6" width="42" height="20" rx="2" fill="#101f2e"/>
      <path d="M13 16h7m4 0h7m4 0h7" stroke="#69daf1" strokeWidth="2"/><path d="M13 21h24" stroke="#3e8ca8"/>
      {[14,23,32,41].map(x => <circle key={x} cx={x} cy="33" r="2" fill="#344c5d"/>)}
    </g>
    <Modules x={264} y={265} count={2} light />
    <Breaker x={507} y={133} scale={.84}/><Breaker x={571} y={133} scale={.56}/>
    <Breaker x={506} y={204} scale={.65}/><Breaker x={563} y={204} scale={.65}/>
    <Modules x={504} y={270} count={5} light />
    <Modules x={507} y={321} count={5} />
    <g transform="translate(264 349)">
      <rect width="70" height="16" rx="2" fill="#587b69" stroke="#9cb6a4"/>
      <path d="M4 8h62" stroke="#b0a06c" strokeWidth="5"/>
      {[8,17,26,35,44,53,62].map(x => <circle key={x} cx={x} cy="8" r="2.3" fill="#d4d7c2" stroke="#465944"/>)}
    </g>
    {[249,382,484,619].map(x => <g key={x}><rect x={x} y="68" width="7" height="314" fill="url(#rail)" stroke="#4e677a"/>{Array.from({length:14},(_,i) => <circle key={i} cx={x+3.5} cy={88+i*20} r="1.65" fill="#273b4f"/>)}</g>)}
    <path d="M247 64h383v13H247Zm0 312h383v13H247Z" fill="url(#rail)" stroke="#576f83"/>
    <path d="M247 390h383v17H247Z" fill="#354d62" stroke="#7b92a6"/><path d="m630 390 28-21v16l-28 22" fill="#20374b" stroke="#50697e"/>
    {[262,596].map(x => <rect key={x} x={x} y="395" width="18" height="4" rx="2" fill="#111e2e"/>)}
    <path d="M252 411h378m-367 5h355" stroke="#43627e" strokeWidth="1" opacity=".6"/>
    <g fill="#89a5bc" fontSize="9" fontWeight="600" textAnchor="middle" letterSpacing="1.5">
      <text x="315" y="438">ARRIVÉE</text><text x="437" y="438">RÉPARTITION</text><text x="554" y="438">DÉPARTS</text>
    </g>
  </g>;
}

function Drawing({ selected, select, zoom }: { selected: number; select: (i: number) => void; zoom: number }) {
  return <svg viewBox="0 0 880 462" className="mx-auto block max-w-none" style={{ width: `${zoom}%` }} role="group" aria-label="Coupe annotée du tableau, dix repères interactifs">
    <defs>
      <pattern id="drawing-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0v22" fill="none" stroke="#263c54" strokeWidth=".75" opacity=".65"/></pattern>
      <pattern id="slots" width="10" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1" fill="#9aafbf"/></pattern>
      <linearGradient id="canvas-glow" x2="0" y2="1"><stop stopColor="#152840"/><stop offset="1" stopColor={dark}/></linearGradient>
      <linearGradient id="frame" x2="1" y2="1"><stop stopColor="#8ea4b7"/><stop offset="1" stopColor="#445b70"/></linearGradient>
      <linearGradient id="roof" x2="1" y2="1"><stop stopColor="#7d94aa"/><stop offset="1" stopColor="#2d455c"/></linearGradient>
      <linearGradient id="side" x2="1" y2="0"><stop stopColor="#59748a"/><stop offset="1" stopColor="#263b4e"/></linearGradient>
      <linearGradient id="panel" x2="0" y2="1"><stop stopColor="#455e73"/><stop offset=".45" stopColor="#344c60"/><stop offset="1" stopColor="#293e52"/></linearGradient>
      <linearGradient id="rail" x2="1" y2="1"><stop stopColor="#a0b5c3"/><stop offset=".47" stopColor="#6e889e"/><stop offset="1" stopColor="#465e74"/></linearGradient>
      <linearGradient id="device" x2="0" y2="1"><stop stopColor="#8099ad"/><stop offset=".25" stopColor="#60788d"/><stop offset=".46" stopColor="#526a7e"/><stop offset="1" stopColor="#849caf"/></linearGradient>
      <linearGradient id="copper"><stop stopColor="#8b5843"/><stop offset=".55" stopColor="#d39a70"/><stop offset="1" stopColor="#77503d"/></linearGradient>
      <linearGradient id="neutral"><stop stopColor="#376281"/><stop offset=".5" stopColor="#7eacc5"/><stop offset="1" stopColor="#426b88"/></linearGradient>
    </defs>
    <rect width="880" height="462" fill="url(#canvas-glow)"/><rect width="880" height="462" fill="url(#drawing-grid)"/>
    <path d="M21 32V21h11m816 0h11v11M21 430v11h11m816 0h11v-11" fill="none" stroke="#45627d"/>
    <g>
      <Cabinet />
      {annotations.map(([index, y, x2, y2, bend], i) => {
        const left = i < 5, x = left ? 31 : 682, start = left ? 223 : 675, active = selected === index;
        return <g key={index} role="button" tabIndex={0} aria-label={`${number(index)} ${parts[index].name}`} aria-pressed={active} onClick={() => select(index)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(index); } }} className="group cursor-pointer outline-none">
          <path d={`M${start} ${y}H${bend}L${x2} ${y2}`} fill="none" stroke={active ? "#67e4fa" : "#6e9dbd"} strokeWidth={active ? 1.7 : 1} />
          <circle cx={x2} cy={y2} r={active ? 8 : 5} fill={dark} stroke={active ? "#67e4fa" : "#8fc4e2"}/><circle cx={x2} cy={y2} r="2.6" fill={active ? "#67e4fa" : "#8fc4e2"}/>
          <rect x={x} y={y-21} width={left ? 192 : 171} height="42" rx="6" fill={active ? "#14364b" : "#122337"} stroke={active ? "#66ddf4" : "#37516b"} className="group-focus-visible:stroke-white group-hover:stroke-cyan-200" />
          <rect x={x+8} y={y-12} width="25" height="24" rx="4" fill={active ? "#67def4" : "#253e57"}/>
          <text x={x+20.5} y={y+4} textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill={active ? "#0b2537" : "#b5d7ee"}>{number(index)}</text>
          <text x={x+41} y={y+4.5} fontSize="12.6" fontWeight={active ? "700" : "500"} fill={active ? "#d8f8ff" : "#edf4fa"}>{parts[index].short}</text>
        </g>;
      })}
    </g>
  </svg>;
}

function Schematic({ selected, select, zoom }: { selected: number; select: (i: number) => void; zoom: number }) {
  const node = (index: number, label: string) => <button className={`relative z-10 min-h-11 rounded-lg border px-3 py-2 text-sm font-semibold ${selected === index ? "border-cyan-300 bg-[#153c50] text-cyan-100" : "border-[#45627d] bg-[#172b42] text-slate-100 hover:border-cyan-200"}`} onClick={() => select(index)} aria-pressed={selected === index}><span className="mr-2 font-mono text-cyan-200">{number(index)}</span>{label}</button>;
  return <div className="grid min-h-[350px] place-items-center overflow-hidden bg-[#111f32] p-5 [background-image:linear-gradient(#243950_1px,transparent_1px),linear-gradient(90deg,#243950_1px,transparent_1px)] [background-size:22px_22px] sm:min-h-[426px]" style={{ zoom: zoom / 100 }}>
    <div className="flex w-full max-w-2xl flex-col items-center">
      <div className="flex flex-wrap justify-center gap-2">{node(0, "Source normale")}</div>
      <div className="h-4 w-px bg-cyan-400"/>{node(1, "Q0 · Coupure / protection générale")}
      <div className="h-5 w-px bg-cyan-400"/>
      <div className="w-full rounded-lg border border-cyan-600/70 bg-[#10293b] p-3 text-center">{node(4, "Barres L1 · L2 · L3 · N")}</div>
      <div className="grid w-full grid-cols-2 gap-x-2 gap-y-3 pt-4 sm:grid-cols-4">
        {[[5,"Départs QF"],[2,"Mesure / TC"],[3,"SPD"],[6,"Auxiliaires"]].map(([i,label]) => <div key={i} className="relative flex justify-center before:absolute before:-top-4 before:h-4 before:w-px before:bg-cyan-500">{node(Number(i), String(label))}</div>)}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">{node(7, "Liaisons vers les charges")}</div>
      <div className="mt-4 flex w-full flex-wrap justify-center gap-2 border-t border-dashed border-emerald-400/70 pt-3">{node(8, "PE · Terre et masses")}{node(10, "Variante : secours + inverseur")}</div>
      <p className="mt-4 text-center text-sm text-slate-300">Vue fonctionnelle simplifiée, sans représentation des pôles ni des liaisons de mesure.</p>
    </div>
  </div>;
}

const legend = [["#b77a54", "L1–L3", "Phases"], ["#5596c3", "N", "Neutre"], ["#52866c", "PE", "Terre"], ["#53abc5", "AUX", "Auxiliaires"]] as const;
const groups = ["Tous", ...new Set(parts.map(p => p.group))];

export default function App() {
  const [selected, setSelected] = useState(1);
  const [view, setView] = useState<"cut" | "schema">("cut");
  const [zoom, setZoom] = useState(100);
  const [filter, setFilter] = useState("Tous");
  const [query, setQuery] = useState("");
  const detail = useRef<HTMLElement>(null);
  const part = parts[selected];
  const chooseView = (v: "cut" | "schema") => { setView(v); setZoom(100); };
  const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const visible = parts.map((p, i) => ({ ...p, i })).filter(p => (filter === "Tous" || p.group === filter) && normalize(`${number(p.i)} ${p.name} ${p.short} ${p.group} ${p.desc} ${p.specs.flat().join(" ")}`).includes(normalize(query.trim())));
  const tab = (v: "cut" | "schema", icon: IconName, label: string) => <button type="button" onClick={() => chooseView(v)} aria-pressed={view === v} className={`flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-semibold transition-colors ${view === v ? "bg-white text-[#194faa] shadow-[0_1px_3px_#172c4622]" : "text-[#465770] hover:text-[#194faa]"}`}><Icon name={icon} size={17}/>{label}</button>;
  return <div className="min-h-screen bg-[#f3f6fb] text-[#15253e]">
    <header className="border-b border-[#dce4ef] bg-white">
      <div className="border-b border-[#dce4ef] bg-[#f6f8fc]">
        <div className="mx-auto max-w-[1512px] px-5 sm:px-9 xl:px-14">
          <a href="../index.html" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#194faa] hover:underline"><span aria-hidden="true">←</span> Retour à l’accueil</a>
        </div>
      </div>
      <div className="mx-auto flex min-h-[68px] max-w-[1512px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 sm:px-9 xl:px-14">
        <a href="#" className="flex min-h-11 items-center gap-3 no-underline">
          <span className="grid size-9 place-items-center rounded-[10px] bg-[#1b55bf] text-white"><Icon name="bolt" size={21}/></span>
          <span className="text-[17px] font-bold tracking-[-.035em]">Électro<span className="text-[#2159c0]">Atlas</span></span>
        </a>
        <nav aria-label="Navigation principale" className="flex min-h-11 items-center gap-4 sm:gap-8">
          <a href="#explorateur" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[#194faa]"><Icon name="layers" size={17}/> Explorateur</a>
          <a href="#repertoire" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[#465770] hover:text-[#194faa]"><Icon name="book" size={17}/> Répertoire</a>
        </nav>
        <span className="hidden items-center gap-2 rounded-full border border-[#dce5f1] bg-[#f6f8fc] px-3 py-1.5 font-mono text-xs font-semibold tracking-wide text-[#415571] md:flex"><span className="size-1.5 rounded-full bg-[#3976d6]"/> COLLECTION · ÉLECTRICITÉ BT</span>
      </div>
    </header>

    <main className="mx-auto max-w-[1512px] px-5 pb-14 sm:px-9 xl:px-14">
      <section aria-labelledby="page-title" className="py-8 sm:pb-8 sm:pt-10">
        <div className="mb-4 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[.13em] text-[#40536f]"><span className="rounded-md bg-[#e4edfe] px-2 py-1.5 text-[#1c53b4]">Fiche 01</span><span className="h-px w-5 bg-[#889ab3]"/> Distribution électrique</div>
        <h1 id="page-title" className="text-[clamp(2.35rem,5vw,4.2rem)] font-bold leading-[1.01] tracking-[-.068em]">Le TGBT, de l’intérieur<span className="text-[#2460cc]">.</span></h1>
        <p className="mt-4 max-w-[760px] text-[16px] leading-7 text-[#455772] sm:text-[17px]">Explorez le Tableau Général Basse Tension : de l’arrivée réseau aux départs, découvrez le rôle des composants et la façon dont ils s’articulent.</p>
      </section>

      <section id="explorateur" aria-label="Explorateur du TGBT" className="scroll-mt-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#dce5f1] bg-[#eaf0f8] p-1">{tab("cut","layers","Vue annotée")}{tab("schema","schema","Schéma unifilaire")}</div>
          <div className="flex items-center gap-2 rounded-full border border-[#dae4f0] bg-white px-3.5 py-2 text-sm font-medium text-[#435672]"><span className="size-2 rounded-full bg-[#3377d7]"/> Configuration type <span className="text-[#60738d]">·</span> 400/230 V</div>
        </div>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="overflow-hidden rounded-2xl border border-[#253a53] bg-[#0b1628] shadow-[0_8px_21px_#233d5c1c]">
            <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-3 border-b border-[#263a52] px-4 py-2 text-slate-100 sm:px-5">
              <div className="flex items-center gap-2.5"><span className="size-2 rounded-full bg-[#63e0f5] shadow-[0_0_8px_#4ccde080]"/><h2 className="text-sm font-semibold">{view === "cut" ? "Coupe de l’armoire" : "Schéma de distribution"}</h2></div>
              <span className="font-mono text-xs font-medium tracking-[.11em] text-[#a6bbd0]">{view === "cut" ? "FIG. 01 / VUE DE FACE" : "FIG. 02 / UNIFILAIRE"}</span>
            </div>
            {view === "cut" ? <>
              <div className="overflow-auto bg-[#0b1628]"><Drawing selected={selected} select={setSelected} zoom={zoom}/></div>
              <div className="grid grid-cols-5 gap-1 border-t border-[#263a52] p-2 sm:hidden">
                {parts.slice(0, 10).map((p, i) => <button key={p.name} aria-label={`${number(i)} ${p.name}`} aria-pressed={selected === i} onClick={() => {setSelected(i); detail.current?.focus();}} className={`min-h-11 rounded-md font-mono text-sm ${selected === i ? "bg-cyan-300 text-slate-900" : "bg-[#1d324b] text-slate-100"}`}>{number(i)}</button>)}
              </div>
            </> : <div className="max-h-[600px] overflow-auto"><Schematic selected={selected} select={setSelected} zoom={zoom}/></div>}
            <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 border-t border-[#263a52] px-4 text-[#b8cce0] sm:px-5">
              <div className="flex items-center gap-2 text-sm"><Icon name="info" size={16}/> Sélectionnez un repère pour l’explorer</div>
              <div className="flex items-center gap-0.5">
                <button className="grid size-11 place-items-center rounded-md hover:bg-[#263b54] disabled:text-slate-500" aria-label="Réduire le zoom" disabled={zoom <= 80} onClick={() => setZoom(z => z - 10)}><Icon name="minus" size={16}/></button>
                <output aria-label="Niveau de zoom" className="w-12 text-center font-mono text-sm text-slate-100">{zoom}%</output>
                <button className="grid size-11 place-items-center rounded-md hover:bg-[#263b54] disabled:text-slate-500" aria-label="Agrandir le zoom" disabled={zoom >= 130} onClick={() => setZoom(z => z + 10)}><Icon name="plus" size={16}/></button>
                <span className="mx-1 h-5 w-px bg-[#3a506a]"/><button className="grid size-11 place-items-center rounded-md hover:bg-[#263b54]" aria-label="Réinitialiser le zoom" onClick={() => setZoom(100)}><Icon name="reset" size={17}/></button>
              </div>
            </div>
          </div>

          <aside ref={detail} tabIndex={-1} aria-label="Détail du composant" className="overflow-hidden rounded-2xl border border-[#dbe4f0] bg-white shadow-[0_4px_12px_#223e5d0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2159bc]">
            <div aria-live="polite" aria-atomic="true" className="p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[.13em] text-[#415571]">Fiche composant</span>
                <span className="rounded-md bg-[#edf3fd] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#2057b5]">{number(selected)} / {parts.length}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e9f1fe] text-[#225dc4]"><Icon name={selected === 1 ? "bolt" : selected === 8 ? "shield" : "layers"} size={23}/></span>
                <div><p className="text-sm font-semibold text-[#235ab6]">{part.group}</p><h2 className="mt-0.5 text-[23px] font-bold leading-7 tracking-[-.045em]">{part.name}</h2></div>
              </div>
              <p className="mt-4 text-sm leading-[1.65] text-[#40536e]">{part.desc}</p>
              <dl className="mt-5 border-t border-[#e3eaf3]">
                {part.specs.map(([k,v]) => <div className="grid grid-cols-[.78fr_1.22fr] gap-2 border-b border-[#e3eaf3] py-2.5 text-sm leading-5" key={k}><dt className="text-[#465972]">{k}</dt><dd className="font-semibold text-[#243751]">{v}</dd></div>)}
              </dl>
              <div className="mt-5 rounded-lg border border-[#dce8fa] bg-[#edf4ff] p-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1e52a6]"><Icon name="info" size={16}/> Point de vigilance</div>
                <p className="mt-1.5 text-sm leading-5 text-[#3b5271]">{part.note}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#e3eaf3] bg-[#f8fafd] px-3 py-1.5 sm:px-4">
              <button className="grid size-11 shrink-0 place-items-center rounded-lg text-[#2555a0] hover:bg-[#e5edfb]" aria-label="Composant précédent" onClick={() => setSelected(i => (i + parts.length - 1) % parts.length)}><span className="rotate-180"><Icon name="arrow" size={18}/></span></button>
              <span className="text-center text-sm font-medium text-[#475d79]">{part.status}</span>
              <button className="grid size-11 shrink-0 place-items-center rounded-lg text-[#2555a0] hover:bg-[#e5edfb]" aria-label="Composant suivant" onClick={() => setSelected(i => (i + 1) % parts.length)}><Icon name="arrow" size={18}/></button>
            </div>
          </aside>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-[#dce5f1] bg-white px-5 py-3.5">
          <h2 className="font-mono text-xs font-semibold tracking-[.12em] text-[#425672] uppercase">Légende</h2>
          {legend.map(([c, code, label]) => <span key={code} className="flex items-center gap-2 text-sm text-[#425672]"><span className="h-[3px] w-5 rounded" style={{ background: c }}/><strong className="text-[#263a55]">{code}</strong> {label}</span>)}
          <span className="text-sm text-[#526580] xl:ml-auto">Couleurs du dessin, non normatives</span>
        </div>
      </section>

      <section id="repertoire" aria-labelledby="directory-title" className="mt-10 scroll-mt-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[.13em] text-[#235ab6]"><Icon name="grid" size={16}/> Index technique</div>
            <h2 id="directory-title" className="text-3xl font-bold tracking-[-.045em]">Répertoire des composants</h2>
            <p className="mt-2 text-sm leading-6 text-[#455772]">Les 10 repères de la coupe, complétés par 4 équipements selon l’installation.</p>
          </div>
          <label className="flex min-h-11 w-full max-w-[300px] items-center gap-2 rounded-lg border border-[#ccd9e9] bg-white px-3 text-[#435975]"><Icon name="search" size={18}/><span className="sr-only">Rechercher un composant</span><input type="search" placeholder="Rechercher un composant" value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent py-2 text-sm placeholder:text-[#526680]"/></label>
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {groups.map(g => <button key={g} onClick={() => setFilter(g)} aria-pressed={filter === g} className={`min-h-11 rounded-lg border px-3.5 text-sm font-semibold ${filter === g ? "border-[#2159bc] bg-[#2159bc] text-white" : "border-[#d7e2ef] bg-white text-[#405573] hover:border-[#6894ce]"}`}>{g}</button>)}
          <p role="status" className="px-1 text-sm text-[#526580]">{visible.length} résultat{visible.length === 1 ? "" : "s"}</p>
        </div>
        {visible.length > 0 ? <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(p => <button key={p.i} aria-pressed={selected === p.i} onClick={() => { setSelected(p.i); detail.current?.scrollIntoView({ block: "center" }); detail.current?.focus({ preventScroll: true }); }} className={`flex min-h-[70px] items-center gap-3 rounded-xl border px-3 py-3 text-left hover:border-[#6894ce] ${selected === p.i ? "border-[#90afe4] bg-[#ebf2ff]" : "border-[#dce5f1] bg-white"}`}>
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#e6efff] font-mono text-sm font-bold text-[#2358b9]">{number(p.i)}</span><span className="min-w-0 flex-1"><strong className="block text-sm">{p.name}</strong><span className="block text-sm text-[#495f7d]">{p.group}</span></span><span className="text-[#385d91]"><Icon name="chevron" size={17}/></span>
          </button>)}
        </div> : <div className="rounded-xl border border-[#dce5f1] bg-white p-5 text-sm text-[#455772]">Aucun composant trouvé. Essayez un autre terme ou filtre.</div>}
      </section>

      <footer className="mt-8 flex items-start gap-3 rounded-xl border border-[#dce5f1] bg-[#eaf0f9] p-4 text-sm leading-6 text-[#405572]">
        <span className="mt-0.5 shrink-0 text-[#235ab6]"><Icon name="shield" size={20}/></span>
        <p><strong className="text-[#223b5b]">Document pédagogique, pas un plan d’exécution.</strong> Pour un TGBT réel, consulter le schéma et la documentation constructeur, ainsi que les exigences applicables (notamment NF EN IEC 61439-1/-2 pour l’ensemble et NF C 15-100 pour les installations concernées en France). Les interventions sont réservées aux personnes habilitées.</p>
      </footer>
    </main>
  </div>;
}
