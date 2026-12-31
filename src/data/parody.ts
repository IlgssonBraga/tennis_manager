// Topo do circuito em versão parodiada. Arquivo isolado para troca fácil.
// Ordem ≈ ranking de dez/2026. nome | país | idade em 2027 | altura | estilo | pisos favoritos (C saibro, G grama, H dura, I indoor) | potencial extra | mão+backhand (D/C destro/canhoto, 1/2 mãos)
// Estilos: A agressivo de fundo, D contra-atacante, S sacador, T completo, V saque e voleio
export const PARODY = `
Alexandre Zveroff|GER|30|198|T|HIC|0|D2
Yannick Sinder|ITA|26|191|A|HI|2|D2
Carlos Alcatraz|ESP|24|183|T|CGH|3|D2
Ben Skelton|USA|25|193|S|HG|2|C2
Danil Medvedoff|RUS|31|198|D|H|0|D2
Arthur Filz|FRA|23|185|A|CH|3|D2
Flavio Coboldi|ITA|25|183|A|CG|1|D2
Frances Tiafoso|USA|29|188|A|HG|0|D2
Tyler Fritzen|USA|30|196|S|HG|0|D2
Rafa Jodarte|ESP|21|191|A|CH|6|D2
Alex de Minuto|AUS|28|183|D|HG|0|D2
Novak Djokobit|SRB|40|188|T|HGI|0|D2
Tommy Paulson|USA|30|185|T|HG|0|D2
Jiri Lehecko|CZE|26|185|A|HI|1|D2
Jakub Mensikov|CZE|22|196|S|HI|5|D2
Alejandro Fokinha|ESP|28|183|T|C|0|D2
Felix Auger-Aliado|CAN|27|193|S|IH|0|D2
Casper Rude|NOR|29|183|A|C|0|D2
Brandon Nakamoto|USA|26|188|D|GH|1|D2
Francisco Cerundelo|ARG|29|185|A|C|0|D2
Lorenzo Musetto|ITA|25|185|T|C|1|D1
Holger Rúnico|DEN|24|188|A|CI|2|D2
Taylon Greekspur|NED|31|188|A|GI|0|D2
Karen Khachanoff|RUS|31|198|A|HC|0|D2
Andrei Rubliov|RUS|30|188|A|HC|0|D2
João Fonsêca Neto|BRA|21|186|A|CH|7|D2
Learner Tienn|USA|22|180|D|H|5|C2
Jack Drapper|GBR|26|193|A|HG|2|C2
Ugo Humbertin|FRA|29|188|A|IG|0|C2
Stefanos Tsitsipasso|GRE|29|193|A|C|0|D1
Tomas Machaco|CZE|27|183|T|H|0|D2
Alexei Popirin|AUS|28|196|S|H|0|D2
Denis Shapovaloff|CAN|28|185|A|IG|0|C1
Matteo Berretini|ITA|31|196|S|GC|0|D2
Gabriel Diallô|CAN|26|203|S|GH|2|D2
Alex Michelson|USA|23|193|A|H|3|D2
Sebastian Kordas|USA|27|196|A|HG|0|D2
Tomas Echeverri|ARG|28|196|A|C|0|D2
Luciano Darderio|ITA|25|183|A|C|1|D2
Giovanni Mpetshi-Pericardo|FRA|24|203|S|GI|2|D2
Sebastian Baes|ARG|27|170|D|C|0|D2
Alexandre Mullerin|FRA|30|183|T|C|0|D2
Hubert Hurkatz|POL|30|196|S|GI|0|D2
Nuno Borgês|POR|30|185|T|HC|0|D2
Jaume Munário|ESP|30|183|D|C|0|D2
Corentin Moutette|FRA|28|175|D|C|0|C2
Zizou Berg|BEL|28|185|A|H|0|D2
Miomir Kecmanovik|SRB|28|183|D|H|0|D2
Marcos Gironda|USA|34|180|D|H|0|D2
Fabian Marozsan-Kiss|HUN|28|193|A|C|0|D2
Alexander Bublique|KAZ|30|196|S|GI|0|D2
Joel Schwarzwald|AUT|21|183|T|C|6|C2
Martin Landaluz|ESP|21|191|A|CH|7|D2
Moïse Kouameh|FRA|18|191|A|HC|12|D2
Rei Sakamotto|JPN|21|195|S|H|7|D2
Federico Cinnà|ITA|20|185|A|C|8|D2
Darwin Branch|USA|20|191|S|HC|8|C2
Jan Kumstadt|CZE|20|188|A|H|8|D2
Nicolai Budkov Kjærlig|NOR|21|180|T|G|6|D2
Nicolas Jarrow|CHI|32|201|S|C|0|D2
Camilo Ugo Caramelli|ARG|28|185|D|C|0|D2
Mariano Navonne|ARG|26|178|D|C|0|D2
Arthur Rinderquech|FRA|32|196|S|IG|0|D2
Botic van de Zandschoen|NED|32|191|T|H|0|D2`.trim().split('\n').map((l) => l.split('|'));
