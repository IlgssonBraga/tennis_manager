// código | nome | nome em inglês (fonte do calendário) | continente | banco de nomes | mistura de aparência
// Aparência: N norte-europeia, M mediterrânea, L latina/mestiça, B negra, A árabe/magrebina, S sul-asiática, E leste-asiática, T sudeste-asiática
const RAW = `
ALG|Argélia|Algeria|AF|arab|A90B10
ANG|Angola|Angola|AF||B95M5
ARG|Argentina|Argentina|SA|arg|M68L22N10
ARM|Armênia|Armenia|AS|arm|M80A20
AUS|Austrália|Australia|OC|anglo|N66M18E7S5B4
AUT|Áustria|Austria|EU|ger|N80M18B2
AZE|Azerbaijão|Azerbaijan|AS|kaz|M80A20
BEL|Bélgica|Belgium|EU|bel|N66M14B12A8
BER|Bermudas|Bermuda|NA||B60N40
BIH|Bósnia|Bosnia and Herzegovina|EU|balk|N55M45
BLR|Belarus|Belarus|EU|rus|N95M5
BOL|Bolívia|Bolivia|SA|lat|L80M20
BOT|Botsuana|Botswana|AF||B100
BRA|Brasil|Brazil|SA|bra|M44L30B16N9E1
BRN|Bahrein|Bahrain|AS||A100
BUL|Bulgária|Bulgaria|EU|bul|M60N40
CAN|Canadá|Canada|NA|can|N54M14B14E10S8
CGO|Congo|Republic of the Congo|AF||B100
CHI|Chile|Chile|SA|lat|M50L50
CHN|China|China|AS|chn|E100
CIV|Costa do Marfim|Ivory Coast|AF|wafr|B100
COL|Colômbia|Colombia|SA|lat|L55M30B15
CRC|Costa Rica|Costa Rica|NA|lat|L55M45
CRO|Croácia|Croatia|EU|balk|N55M45
CYP|Chipre|Cyprus|EU|gre|M90N10
CZE|Tchéquia|Czech Republic|EU|cze|N85M15
DEN|Dinamarca|Denmark|EU|sca|N88M7B5
DOM|República Dominicana|Dominican Republic|NA|lat|L50B40M10
ECU|Equador|Ecuador|SA|lat|L70M25B5
EGY|Egito|Egypt|AF|arab|A95B5
ESA|El Salvador|El Salvador|NA|lat|L80M20
ESP|Espanha|Spain|EU|esp|M80N14L4B2
EST|Estônia|Estonia|EU|bal|N97M3
FIN|Finlândia|Finland|EU|fin|N94M3B3
FRA|França|France|EU|fra|N42M26B19A11E2
GBR|Grã-Bretanha|United Kingdom|EU|anglo|N66B14S9M9E2
GEO|Geórgia|Georgia|AS|geo|M90N10
GER|Alemanha|Germany|EU|ger|N76M14A5B5
GRE|Grécia|Greece|EU|gre|M88N12
GUM|Guam|Guam|OC||T100
HKG|Hong Kong|Hong Kong|AS|chn|E95N5
HUN|Hungria|Hungary|EU|hun|N72M28
INA|Indonésia|Indonesia|AS|sea|T100
IND|Índia|India|AS|ind|S100
IRI|Irã|Iran|AS|per|A70M30
IRL|Irlanda|Ireland|EU|anglo|N94B4M2
ISR|Israel|Israel|AS|isr|M75A15N10
ITA|Itália|Italy|EU|ita|M76N18B4A2
JAM|Jamaica|Jamaica|NA|anglo|B95S5
JPN|Japão|Japan|AS|jpn|E98B2
KAZ|Cazaquistão|Kazakhstan|AS|kaz|N45E55
KOR|Coreia do Sul|South Korea|AS|kor|E100
KUW|Kuwait|Kuwait|AS|arab|A95B5
LAT|Letônia|Latvia|EU|bal|N97M3
LTU|Lituânia|Lithuania|EU|bal|N97M3
LUX|Luxemburgo|Luxembourg|EU|bel|N80M20
MAR|Marrocos|Morocco|AF|arab|A90B10
MAS|Malásia|Malaysia|AS|sea|T55E30S15
MDA|Moldávia|Moldova|EU|rou|M60N40
MEX|México|Mexico|NA|lat|L65M35
MKD|Macedônia do Norte|North Macedonia|EU|balk|M70N30
MLT|Malta|Malta|EU||M100
MON|Mônaco|Monaco|EU|fra|M60N40
NCL|Nova Caledônia|New Caledonia|OC||T50N50
NED|Holanda|Netherlands|EU|ned|N76B12M7T5
NGR|Nigéria|Nigeria|AF|wafr|B100
NOR|Noruega|Norway|EU|sca|N90M5B5
NZL|Nova Zelândia|New Zealand|OC|anglo|N76T14E6S4
PAK|Paquistão|Pakistan|AS|pak|S70A30
PAR|Paraguai|Paraguay|SA|lat|L55M45
PER|Peru|Peru|SA|lat|L70M25B5
POL|Polônia|Poland|EU|pol|N94M6
POR|Portugal|Portugal|EU|por|M85N8B7
ROU|Romênia|Romania|EU|rou|M60N40
RSA|África do Sul|South Africa|AF|rsa|N56B36S8
RUS|Rússia|Russia|EU|rus|N86M9E5
RWA|Ruanda|Rwanda|AF||B100
SEN|Senegal|Senegal|AF|wafr|B100
SGP|Singapura|Singapore|AS|chn|E75T15S10
SLO|Eslovênia|Slovenia|EU|balk|N75M25
SMR|San Marino|San Marino|EU|ita|M100
SRB|Sérvia|Serbia|EU|balk|N50M50
SUI|Suíça|Switzerland|EU|sui|N66M22B7S5
SVK|Eslováquia|Slovakia|EU|cze|N85M15
SWE|Suécia|Sweden|EU|sca|N82M8B7A3
SYR|Síria|Syria|AS|arab|A60M40
THA|Tailândia|Thailand|AS|tha|T100
TPE|Taiwan|Taiwan|AS|twn|E100
TUN|Tunísia|Tunisia|AF|arab|A92B8
TUR|Turquia|Turkey|AS|tur|M75A25
UAE|Emirados Árabes|United Arab Emirates|AS|arab|A100
UKR|Ucrânia|Ukraine|EU|ukr|N90M10
QAT|Catar|Qatar|AS|arab|A100
URU|Uruguai|Uruguay|SA|arg|M85L10B5
USA|Estados Unidos|United States|NA|usa|N50B19M10L9E7S5
UZB|Uzbequistão|Uzbekistan|AS|kaz|E45M55
VEN|Venezuela|Venezuela|SA|lat|L60M30B10
VIE|Vietnã|Vietnam|AS|vie|E50T50`;

export interface Nation { code: string; name: string; en: string; cont: string; pool: string; look: [string, number][] }
export const NATIONS: Record<string, Nation> = {};
for (const line of RAW.trim().split('\n')) {
  const [code, name, en, cont, pool, look] = line.split('|');
  NATIONS[code] = { code, name, en, cont, pool, look: [...look.matchAll(/([A-Z])(\d+)/g)].map((m) => [m[1], +m[2]] as [string, number]) };
}
export const playable = () => Object.values(NATIONS).filter((n) => n.pool).sort((a, b) => a.name.localeCompare(b.name, 'pt'));
