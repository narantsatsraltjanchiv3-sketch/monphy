#!/usr/bin/env python3
"""
Builds frontend/src/content/formulas/library.ts from:
  docs/formulas/fizikiin_tomyoonii_san_mn.json   Mongolian master (categories, formulas, LaTeX, constants)
  docs/formulas/physics_formulas_database.json   English names and variable meanings (matched by meaning)
  docs/formulas/extras.json                      hand-written usage / worked examples / grades
Run:  npm run formulas   (in frontend/)
The script stops with a clear message if anything is missing a translation or unit.
"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.join(ROOT, 'docs', 'formulas')
OUT = os.path.join(ROOT, 'frontend', 'src', 'content', 'formulas', 'library.ts')
mn = json.load(open(os.path.join(D, 'fizikiin_tomyoonii_san_mn.json'), encoding='utf-8'))
en = json.load(open(os.path.join(D, 'physics_formulas_database.json'), encoding='utf-8'))
EXTRAS = json.load(open(os.path.join(D, 'extras.json'), encoding='utf-8'))['formulas']
ADDITIONS = json.load(open(os.path.join(D, 'additions.json'), encoding='utf-8'))['categories']
added = 0

# Mongolian formula id -> English formula id (the two files are numbered differently; matched by meaning)
PAIR = {
 'kin_01':'kin_01','kin_02':'kin_02','kin_03':'kin_03','kin_04':'kin_04','kin_05':'kin_05','kin_06':'kin_06','kin_07':'kin_07','kin_08':'kin_08','kin_09':'kin_09','kin_10':'kin_10',
 'dyn_01':'dyn_01','dyn_02':'dyn_02','dyn_03':'dyn_03','dyn_04':'dyn_04','dyn_05':'dyn_05','dyn_06':'dyn_06','dyn_07':'dyn_07','dyn_08':'dyn_08',
 'rot_01':'rot_01','rot_02':'rot_02','rot_03':'rot_03','rot_04':'rot_04','rot_05':'rot_05','rot_06':'rot_06',
 'wem_01':'wem_01','wem_02':'wem_02','wem_03':'wem_03','wem_04':'wem_04','wem_05':'wem_05','wem_06':'wem_06','wem_07':'wem_07','wem_08':'wem_08',
 'flu_01':'fld_02','flu_02':'fld_01','flu_03':'fld_03','flu_04':'fld_04','flu_05':'fld_05','flu_06':'fld_06','flu_07':'fld_07',
 'thm_01':'thm_01','thm_02':'thm_03','thm_03':'thm_04','thm_04':'thm_02','thm_06':'thm_05','thm_07':'thm_07','thm_08':'thm_08','thm_09':'thm_06','thm_10':'thm_09',
 'wav_01':'wav_01','wav_02':'wav_02','wav_04':'wav_03','wav_05':'wav_04','wav_06':'wav_05','wav_08':'wav_06',
 'em_01':'em_01','em_02':'em_02','em_04':'em_03','em_05':'em_04','em_06':'em_05','em_07':'em_06','em_08':'em_08','em_09':'em_09','em_11':'em_10',
 'opt_01':'opt_01','opt_02':'opt_02','opt_04':'opt_03','opt_07':'opt_05',
 'rel_01':'rel_01','rel_02':'rel_02','rel_03':'rel_03','rel_04':'rel_05','rel_05':'rel_06',
 'qn_01':'qm_01','qn_02':'qm_02','qn_03':'qm_03','qn_04':'qm_06','qn_05':'qm_04','qn_06':'qm_05','qn_07':'qm_08','qn_08':'qm_07',
 'ast_01':'ast_03','ast_02':'ast_04','ast_03':'ast_02','ast_04':'ast_01',
}

enf = {f['id']: f for c in en['categories'] for f in c['formulas']}

# ---------- topics ----------
TOPIC = {  # mn category id → (app id, icon, English description)
 'kinematics': ('kinematics', 'v', 'Describes how objects move, without looking at the forces that cause the motion.'),
 'dynamics': ('dynamics', 'F', 'The laws that connect forces and motion, including gravitation.'),
 'statics_rotation': ('statics-rotation', 'M', 'Conditions for balance and the rotation of rigid bodies.'),
 'work_energy_momentum': ('work-energy', 'E', 'Conservation laws and how mechanical energy changes form.'),
 'fluids': ('fluids', 'ρ', 'Pressure in liquids and gases, buoyancy and the laws of flow.'),
 'thermodynamics': ('thermodynamics', 'pV', 'Heat, temperature, the ideal gas laws and the laws of thermodynamics.'),
 'waves_oscillations': ('waves', 'λ', 'Harmonic oscillations, pendulums, wave propagation and acoustics.'),
 'electromagnetism': ('electromagnetism', 'I', 'Electrostatics, direct and alternating current, magnetic fields and Maxwell’s equations.'),
 'optics': ('optics', 'n', 'Geometric optics, wave optics and the properties of light.'),
 'relativity': ('relativity', 'c', 'Formulas from Einstein’s special and general relativity.'),
 'quantum_nuclear': ('quantum', 'hν', 'The photoelectric effect, atomic structure, quantum mechanics and nuclear decay.'),
 'astrophysics': ('astrophysics', '☉', 'Stars, black holes and the expansion of the universe.'),
}
# Topics that exist only in additions.json (not in the two main files), shown before the others
NEW_TOPICS = {  # additions category id → (app id, icon, name, description)
 'vectors': ('vectors', '→', dict(mn='Вектор', en='Vectors'),
             dict(mn='Векторын модуль, проекц, нэмэх ба хасах, скаляр ба вектор үржвэр — кинематик, динамикийн суурь.',
                  en='Magnitude, components, adding and subtracting vectors, dot and cross products: the basis of kinematics and dynamics.')),
}
strip_num = lambda s: re.sub(r'^\d+\.\s*', '', s)

# ---------- units ----------
UNIT_EN = {'м':'m','с':'s','кг':'kg','Н':'N','Ж':'J','Дж':'J','Вт':'W','Па':'Pa','К':'K','моль':'mol','А':'A','В':'V','Ом':'Ω','Кл':'C','Тл':'T','Вб':'Wb','Гн':'H','Ф':'F','Гц':'Hz','рад':'rad','эВ':'eV','МэВ':'MeV','Дптр':'dpt','км':'km','Мпк':'Mpc','°С':'°C','эсвэл':'or','С':'C'}
def unit_en(u):
    def rep(m):
        t = m.group(0)
        if t not in UNIT_EN: raise SystemExit(f'Unknown unit token {t!r} in {u!r}')
        return UNIT_EN[t]
    return re.sub(r'°С|[А-Яа-яЁёӨөҮү]+', rep, u)
UNIT_OK = re.compile(r'^[A-Za-zА-Яа-яЁёӨөҮүΩ°²³⁴⁻¹·/()\s%]+$')
def split_meaning(text):
    m = re.match(r'^(.*?)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$', text)
    if m and UNIT_OK.match(m.group(2)) and '≈' not in m.group(2):
        return m.group(1).strip(), m.group(2).strip()
    return text.strip(), '—'

# ---------- English for what the English file lacks (written by hand) ----------
EN_NAME = {  # unpaired Mongolian formulas, and combined ones
 'thm_05': 'Combined gas law (Clapeyron)', 'thm_10': 'Heat engine efficiency and the Carnot cycle', 'thm_11': 'Relative humidity of air',
 'wav_01': 'Period and frequency', 'wav_03': 'Maximum speed and acceleration in oscillation', 'wav_06': 'Wavelength and wave speed', 'wav_07': 'Echo: distance to a reflecting surface',
 'em_02': 'Electric field strength', 'em_03': 'Voltage and potential difference', 'em_04': 'Capacitance and energy of a capacitor', 'em_05': "Current and Ohm's law",
 'em_07': 'Joule–Lenz law and electric power', 'em_08': 'Ampère and Lorentz forces', 'em_09': "Magnetic flux and Faraday's law of induction",
 'em_10': "Thomson's formula and AC impedance", 'opt_03': 'Critical angle for total internal reflection', 'opt_04': 'Thin lens equation and optical power',
 'opt_05': 'Linear magnification of a lens', 'opt_06': 'Interference maxima and minima', 'rel_04': 'Mass–energy relation and total energy',
 'qn_01': 'Photon energy and momentum', 'qn_04': "Bohr's second postulate and hydrogen energy levels", 'qn_07': 'Mass defect and nuclear binding energy',
 'thm_06': 'Internal energy of a monatomic ideal gas', 'thm_08': 'Heat of melting and vaporisation', 'wem_08': 'Efficiency',
}
EN_VAR = {  # (formula id, symbol) → English meaning
 ('dyn_03','F_{\\text{үр}}'):'friction force',('dyn_04','F_{\\text{ух}}'):'elastic (restoring) force',('dyn_07','v_1'):'first cosmic velocity',
 ('dyn_08','M'):'mass of the central body',('rot_01','M'):'moment of force (torque)',('rot_03','m'):'mass',('rot_03','R'):'distance from the axis of rotation',
 ('rot_04','M'):'net torque',('rot_04','\\varepsilon'):'angular acceleration',('wem_02','N'):'power',('wem_08','A_{\\text{аш}}'):'useful work',
 ('wem_08','A_{\\text{бүх}}'):'total work done',('flu_05','\\rho_{\\text{ш}}'):'density of the liquid',('flu_05','V_{\\text{ж}}'):'submerged volume',
 ('flu_06','S_1, S_2'):'cross-sectional areas of the pipe',('flu_06','v_1, v_2'):'flow speeds',('thm_02','p'):'pressure',('thm_05','p'):'pressure',
 ('thm_05','V'):'volume',('thm_05','T'):'temperature',('thm_06','\\nu'):'amount of substance',('thm_06','T'):'temperature',
 ('thm_07','\\Delta t'):'change in temperature',('thm_08','m'):'mass',('thm_10','Q_1'):'heat taken from the heater',('thm_10','Q_2'):'heat given to the cooler',
 ('thm_10','T_1, T_2'):'temperatures of the heater and the cooler',('thm_11','\\varphi'):'relative humidity',('thm_11','p'):'partial pressure of water vapour',
 ('thm_11','p_0'):'saturated vapour pressure',('wav_01','\\nu'):'frequency',('wav_01','N'):'number of oscillations',('wav_03','v_{\\max}'):'maximum speed',
 ('wav_03','a_{\\max}'):'maximum acceleration',('wav_03','A'):'amplitude',('wav_06','\\nu'):'frequency',('wav_07','s'):'distance to the obstacle',
 ('wav_07','v'):'speed of sound (≈ 340 m/s in air)',('wav_07','t'):'total time (there and back)',('wav_08',"\\nu'"):'observed frequency',('wav_08','\\nu'):'source frequency',
 ('em_03','U'):'voltage',('em_03','A'):'work done by the electric field',('em_03','q'):'charge',('em_03','d'):'distance',('em_04','W'):'energy',
 ('em_05','\\mathcal{E}'):'emf of the source',('em_05','r'):'internal resistance',('em_07','P'):'power',('em_07','U'):'voltage',('em_08','F_L'):'Lorentz force',
 ('em_08','v'):'speed of the charge',('em_09','\\Phi'):'magnetic flux',('em_09','B'):'magnetic induction',('em_09','S'):'area',('em_10','L'):'inductance',
 ('em_10','C'):'capacitance',('em_10','Z'):'impedance (total resistance)',('em_10','X_L'):'inductive reactance',('em_10','X_C'):'capacitive reactance',
 ('em_11','E'):'electric field',('em_11','B'):'magnetic field',('em_11','\\rho'):'charge density',('em_11','J'):'current density',
 ('opt_02','\\alpha'):'angle of incidence',('opt_02','\\gamma'):'angle of refraction',('opt_03','\\alpha_0'):'critical angle',('opt_03','n_1'):'refractive index of the denser medium',
 ('opt_03','n_2'):'refractive index of the less dense medium',('opt_04','D'):'optical power',('opt_05','\\Gamma'):'linear magnification',('opt_05','H'):'image height',
 ('opt_05','h'):'object height',('opt_06','\\Delta d'):'path difference',('opt_06','\\lambda'):'wavelength',('opt_06','k'):'integer (0, ±1, ±2…)',
 ('rel_02','t'):'time in the stationary frame',('rel_02','t_0'):'proper time',('rel_03','l'):'contracted length',('rel_03','l_0'):'proper length',('rel_04','E_0'):'rest energy',
 ('rel_05','R_{\\mu\\nu}'):'Ricci tensor',('rel_05','g_{\\mu\\nu}'):'metric tensor',('qn_01','\\nu'):'frequency',('qn_02','h\\nu'):'photon energy',
 ('qn_02','A_{\\text{гар}}'):'work function',('qn_02','v_{\\max}'):'maximum speed of the photoelectron',('qn_04','E_n, E_m'):'energy levels',
 ('qn_06','\\hbar'):'reduced Planck constant (Dirac constant)',('qn_07','N'):'number of neutrons',('qn_07','E_{\\text{хол}}'):'binding energy',
 ('qn_08','t'):'time',
 # the English file gives values instead of names for these constants
 ('dyn_05','G'):'gravitational constant (6.674 × 10⁻¹¹ N·m²/kg²)',('thm_04','R'):'molar gas constant (8.314 J/(mol·K))',
 ('em_01','k'):'Coulomb constant (8.99 × 10⁹ N·m²/C²)',('qn_01','h'):'Planck constant (6.626 × 10⁻³⁴ J·s)',
 ('ast_01','\\sigma'):'Stefan–Boltzmann constant (5.67 × 10⁻⁸ W/(m²·K⁴))',('ast_02','b'):"Wien's constant (≈ 2.898 × 10⁻³ m·K)",('qn_08','T'):'half-life',('ast_03','R_s'):'Schwarzschild radius',
}
# English-only formulas (with Mongolian written by hand)
EXTRA = {
 'thermodynamics': [dict(id='entropy', mn='Энтропийн өөрчлөлт', en='Entropy change', latex=r'\Delta S = \frac{Q}{T}',
     vars=[(r'\Delta S','энтропийн өөрчлөлт','entropy change','Ж/К'),('Q','буцах процесст шилжсэн дулаан','heat transferred reversibly','Ж'),('T','абсолют температур','absolute temperature','К')])],
 'waves_oscillations': [dict(id='decibels', mn='Дууны чангын түвшин (децибел)', en='Sound intensity level (decibels)', latex=r'\beta = 10 \log_{10}\left(\frac{I}{I_0}\right)',
     vars=[(r'\beta','дууны түвшин','sound level','дБ'),('I','дууны эрчим','sound intensity','Вт/м²'),('I_0','сонсголын босго эрчим (10⁻¹² Вт/м²)','threshold of hearing (10⁻¹² W/m²)','Вт/м²')])],
 'optics': [dict(id='malus', mn='Малюсын хууль (туйлшрал)', en="Malus's law (polarisation)", latex=r'I = I_0 \cos^2\theta',
     vars=[('I','нэвтэрсэн гэрлийн эрчим','transmitted intensity','Вт/м²'),('I_0','туйлширсан гэрлийн анхны эрчим','initial polarised intensity','Вт/м²'),(r'\theta','туйлшруулагчийн тэнхлэгүүдийн хоорондох өнцөг','angle between polariser axes','—')])],
}
UNIT_EN.update({'дБ': 'dB', 'дптр': 'dpt', 'лк': 'lx', 'кд': 'cd', 'Бк': 'Bq', 'Гр': 'Gy', 'Зв': 'Sv', 'пк': 'pc'})

# Mongolian subscripts → English for the English view
SUB = {'үр':'f','ух':'e','аш':'useful','бүх':'total','ш':'f','ж':'sub','хайл':'melt','уур':'vap','гар':'out','цөм':'nuc','хол':'b',' эВ':' eV'}
def to_en(latex):
    def rep(m):
        t = m.group(1)
        if t not in SUB: raise SystemExit(f'No English subscript for {t!r}')
        return '\\text{' + SUB[t] + '}'
    return re.sub(r'\\text\{([^}]*[А-Яа-яӨөҮү][^}]*)\}', rep, latex)

def norm_sym(s): return re.sub(r'\\text\{[^}]*\}|\\vec|\\overline|\\|[{}\s]', '', s)
def parse_en(v):
    out, buf = {}, ''
    for p in [p.strip() for p in v.split(', ')]:
        buf = f'{buf}, {p}' if buf else p
        if ':' in p:
            sym, _, rest = buf.partition(':'); out[norm_sym(sym)] = rest.strip(); buf = ''
    return out

topics, formulas, carried = [], [], []

def add_additions(cat, tid):
    """Standard formulas missing from the two main files (docs/formulas/additions.json)."""
    global added
    for x in ADDITIONS.get(cat, []):
        fid = f'{tid}-{x["id"]}'
        if any(y['id'] == fid for y in formulas): raise SystemExit(f'Duplicate formula id {fid}')
        item = dict(id=fid, topicId=tid, name=dict(mn=x['mn'], en=x['en']), latex=x['latex'], latexEn=x.get('latexEn', x['latex']),
                    variables=[dict(symbol=s, symbolEn=s, meaning=dict(mn=a, en=b), unit=dict(mn=u or '—', en=unit_en(u) if u else '—'))
                               for s, a, b, u in x['vars']])
        formulas.append(item); added += 1
    for x in [x for x in formulas if x['topicId'] == tid]:
        if x.get('latexEn') == x['latex']: x.pop('latexEn', None)
        for v in x['variables']:
            if v.get('symbolEn') == v['symbol']: v.pop('symbolEn', None)

for cat, (tid, icon, name, desc) in NEW_TOPICS.items():
    topics.append(dict(id=tid, icon=icon, name=name, description=desc))
    add_additions(cat, tid)
unknown = set(ADDITIONS) - set(NEW_TOPICS) - {c['id'] for c in mn['categories']}
if unknown: raise SystemExit(f'additions.json has categories with no topic: {sorted(unknown)}')
for ci, (c, ce) in enumerate(zip(mn['categories'], en['categories'])):
    tid, icon, desc_en = TOPIC[c['id']]
    topics.append(dict(id=tid, icon=icon, name=dict(mn=strip_num(c['name']), en=strip_num(ce['name_en'])), description=dict(mn=c['description'], en=desc_en)))
    for n, f in enumerate(c['formulas'], 1):
        e = enf.get(PAIR.get(f['id'], ''))
        ev = parse_en(e['variables']) if e else {}
        name_en = EN_NAME.get(f['id']) or (e and e['name_en'])
        if not name_en: raise SystemExit(f'No English name for {f["id"]}')
        variables = []
        for sym, text in f['variables'].items():
            m_mn, u_mn = split_meaning(text)
            en_text = EN_VAR.get((f['id'], sym)) or ev.get(norm_sym(sym))
            if not en_text: raise SystemExit(f'No English meaning for {f["id"]} {sym}')
            m_en, u_en_raw = split_meaning(en_text) if (f['id'], sym) not in EN_VAR else (en_text, None)
            u_en = unit_en(u_mn) if u_mn != '—' else (u_en_raw if u_en_raw not in (None, '—') else '—')
            variables.append(dict(symbol=sym, symbolEn=to_en(sym), meaning=dict(mn=m_mn, en=m_en), unit=dict(mn=u_mn, en=u_en)))
        item = dict(id=f'{tid}-{n:02d}', topicId=tid, name=dict(mn=f['name'], en=name_en), latex=f['latex'], latexEn=to_en(f['latex']), variables=variables)
        if item['id'] in EXTRAS:
            item.update(EXTRAS[item['id']]); carried.append(item['id'])
        formulas.append(item)
    for x in EXTRA.get(c['id'], []):
        item = dict(id=f'{tid}-{x["id"]}', topicId=tid, name=dict(mn=x['mn'], en=x['en']), latex=x['latex'], latexEn=x['latex'],
                    variables=[dict(symbol=s, symbolEn=s, meaning=dict(mn=a, en=b), unit=dict(mn=u, en=unit_en(u) if u != '—' else '—')) for s, a, b, u in x['vars']])
        formulas.append(item)
    add_additions(c['id'], tid)

# ---------- units and names missing from the source files (written by hand) ----------
UNIT_EN['Мпк'] = 'Mpc'
G = ('гравитацийн тогтмол (6,674 × 10⁻¹¹)', 'gravitational constant (6.674 × 10⁻¹¹)', 'Н·м²/кг²')
HBAR = ('бууруулсан Планкийн тогтмол ħ = h/2π (1,055 × 10⁻³⁴)', 'reduced Planck constant ħ = h/2π (1.055 × 10⁻³⁴)', 'Ж·с')
MOLES = ('бодисын хэмжээ', 'amount of substance', 'моль')
FIX = {  # (app formula id, symbol) → (Mongolian meaning or None = keep, English meaning or None = keep, unit)
 ('dynamics-05', 'G'): G, ('dynamics-06', 'G'): G, ('astrophysics-03', 'G'): G,
 ('thermodynamics-03', 'k_B'): ('Больцманы тогтмол (1,38 × 10⁻²³)', 'Boltzmann constant (1.38 × 10⁻²³)', 'Ж/К'),
 ('thermodynamics-04', '\\nu'): MOLES, ('thermodynamics-06', '\\nu'): MOLES,
 ('thermodynamics-04', 'R'): ('хийн тогтмол (8,314)', 'molar gas constant (8.314)', 'Ж/(моль·К)'),
 ('waves-07', 'v'): ('дууны хурд (агаарт ≈ 340)', 'speed of sound (≈ 340 in air)', 'м/с'),
 ('waves-08', 'v'): (None, None, 'м/с'), ('waves-08', 'v_o'): (None, None, 'м/с'), ('waves-08', 'v_s'): (None, None, 'м/с'),
 ('electromagnetism-01', 'k'): ('Кулоны тогтмол (8,99 × 10⁹)', 'Coulomb constant (8.99 × 10⁹)', 'Н·м²/Кл²'),
 ('electromagnetism-10', 'X_L'): (None, None, 'Ом'), ('electromagnetism-10', 'X_C'): (None, None, 'Ом'),
 ('electromagnetism-11', 'E'): (None, None, 'В/м'), ('electromagnetism-11', 'B'): (None, None, 'Тл'),
 ('electromagnetism-11', '\\rho'): (None, None, 'Кл/м³'), ('electromagnetism-11', 'J'): (None, None, 'А/м²'),
 ('optics-07', 'k'): ('эрэмбийн дугаар (бүхэл тоо)', 'order (an integer)', '—'),
 ('relativity-04', 'p'): (None, None, 'кг·м/с'),
 ('relativity-05', 'R_{\\mu\\nu}'): (None, None, 'м⁻²'), ('relativity-05', '\\Lambda'): (None, None, 'м⁻²'),
 ('relativity-05', 'T_{\\mu\\nu}'): (None, None, 'Ж/м³'),
 ('quantum-01', 'h'): ('Планкийн тогтмол (6,626 × 10⁻³⁴)', 'Planck constant (6.626 × 10⁻³⁴)', 'Ж·с'),
 ('quantum-04', 'E_n, E_m'): (None, None, 'эВ'),
 ('quantum-05', '\\hbar'): HBAR, ('quantum-06', '\\hbar'): HBAR, ('quantum-06', '\\hat{H}'): (None, None, 'Ж'),
 ('astrophysics-01', '\\sigma'): ('Стефан-Больцманы тогтмол (5,67 × 10⁻⁸)', 'Stefan–Boltzmann constant (5.67 × 10⁻⁸)', 'Вт/(м²·К⁴)'),
 ('astrophysics-02', 'b'): ('Винийн тогтмол (≈ 2,898 × 10⁻³)', "Wien's constant (≈ 2.898 × 10⁻³)", 'м·К'),
 ('astrophysics-04', 'H_0'): ('Хабблийн тогтмол (≈ 70)', 'Hubble constant (≈ 70)', 'км/(с·Мпк)'),
 ('astrophysics-parallax', 'p'): ('жилийн параллакс (нумын секунд)', 'annual parallax (arcseconds)', '″'),
}
SYMBOL_EN = {('vectors-work-dot', 'A'): 'W'}  # the English formula uses another letter
UNIT_EN.setdefault('км', 'km')
for f in formulas:
    for v in f['variables']:
        key = (f['id'], v['symbol'])
        if key in FIX:
            a, b, u = FIX.pop(key)
            v['meaning'] = dict(mn=a or v['meaning']['mn'], en=b or v['meaning']['en'])
            v['unit'] = dict(mn=u, en=unit_en(u))
        if key in SYMBOL_EN: v['symbolEn'] = SYMBOL_EN.pop(key)
if FIX or SYMBOL_EN: raise SystemExit(f'Fixes that match nothing: {list(FIX) + list(SYMBOL_EN)}')

constants = []
CONST_EN = {'g':'Free-fall acceleration','G':'Gravitational constant','c':'Speed of light in vacuum','h':'Planck constant','k_B':'Boltzmann constant','N_A':'Avogadro constant',
            'R':'Molar gas constant','k':'Coulomb constant','e':'Elementary charge','m_e':'Electron mass','m_p':'Proton mass','\\sigma':'Stefan–Boltzmann constant'}
for k in mn['constants']:
    constants.append(dict(symbol=k['symbol'], name=dict(mn=k['name'], en=CONST_EN[k['symbol']]), value=k['value'], unit=dict(mn=k['unit'], en=unit_en(k['unit']))))

js = lambda v: json.dumps(v, ensure_ascii=False, indent=2)
src = f"""/**
 * MonPhy formula library — GENERATED from the two JSON files in docs/formulas/
 * (fizikiin_tomyoonii_san_mn.json = Mongolian master, physics_formulas_database.json = English).
 * Do not edit by hand: change the JSON and run `npm run formulas` in frontend/.
 */
import type {{ Formula, FormulaConstant, FormulaTopic }} from '../types'

export const FORMULA_TOPICS: FormulaTopic[] = {js(topics)}

export const FORMULAS: Formula[] = {js(formulas)}

export const CONSTANTS: FormulaConstant[] = {js(constants)}
"""
open(OUT, 'w', encoding='utf-8').write(src)
print(f'added from additions.json: {added}'); print(f'topics {len(topics)}, formulas {len(formulas)}, constants {len(constants)}, with worked examples: {len(carried)}')
