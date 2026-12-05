// Katalog za predlog sajta. Nazivi su opisni, prema njihovim fotografijama i snimcima.
// Cene, alergeni i pun asortiman: dopisuje poslastičarnica. price: null = "Cena po potvrdi".
window.SD = window.SD || {};

SD.categories = [
  { id: 'torte',    name: 'Torte',    img: 'assets/foto-5.jpg', line: 'Cele torte iz vitrine i po porudžbini.' },
  { id: 'kolaci',   name: 'Kolači',   img: 'assets/foto-1.jpg', line: 'Paris-Brest, ekleri i šu.' },
  { id: 'makarons', name: 'Makarons', img: 'assets/st-makaroni.webp', line: 'Pojedinačno ili u kutiji.' },
  { id: 'praline',  name: 'Praline',  img: 'assets/st-praline.webp', line: 'Čokoladne praline.' },
  { id: 'sladoled', name: 'Sladoled', img: 'assets/st-sladoled.webp', line: 'U kornetu.' },
];

const P = (id, cat, name, unit, img, desc, featured) => ({ id, cat, name, unit, img, desc, featured: !!featured, price: null, allergens: 'dopisuje poslastičarnica' });
SD.products = [
  P('torta-cokoladna', 'torte', 'Čokoladna torta', 'torta', 'assets/foto-5.jpg', 'Čokoladna torta sa pločom od čokolade.', true),
  P('torta-beze', 'torte', 'Zapečeni beze', 'torta', 'assets/foto-4.jpg', 'Torta sa zapečenim bezeom.', true),
  P('torta-natpis', 'torte', 'Torta sa natpisom', 'torta', 'assets/poster-1.jpg', 'Torta sa natpisom po želji, kao „Tek 40!“.'),
  P('torta-karamel', 'torte', 'Torta sa karamelom', 'torta', 'assets/st-karamel.webp', 'Torta sa karamelizovanim vrhom.'),
  P('torta-glazura', 'torte', 'Torta u glazuri', 'torta', 'assets/st-cokoladna.webp', 'Čokoladna torta u sjajnoj glazuri.'),

  P('paris-brest', 'kolaci', 'Paris-Brest', 'komad', 'assets/foto-1.jpg', 'Pralina od pistaća, pasta od pistaća, pistaći.', true),
  P('su-malina', 'kolaci', 'Šu Malina vanila', 'komad', 'assets/k-su.webp', 'Maline, vanila, maskarpone.', true),
  P('ekler-cokolada', 'kolaci', 'Ekler Čokolada', 'komad', 'assets/k-ekler.webp', 'Crna čokolada.'),
  P('ekler-malina', 'kolaci', 'Ekler sa malinama', 'komad', 'assets/poster-2.jpg', 'Ekler sa svežim malinama.'),
  P('profiterole', 'kolaci', 'Profiterole', 'porcija', 'assets/st-profiterole.webp', 'Prelivene čokoladom.'),

  P('makarons', 'makarons', 'Makarons', 'komad', 'assets/st-makaroni.webp', 'U više boja i ukusa.'),
  P('makarons-kutija', 'makarons', 'Kutija makaronsa', 'kutija', 'assets/st-kutija.webp', 'Makaronsi u Slatki dan kutiji.'),
  P('praline', 'praline', 'Praline', 'kutija', 'assets/st-praline.webp', 'Čokoladne praline.'),
  P('pralina', 'praline', 'Pralina', 'komad', 'assets/st-pralina.webp', 'Čokoladna pralina.'),
  P('sladoled', 'sladoled', 'Sladoled', 'kornet', 'assets/st-sladoled.webp', 'Sladoled u kornetu.'),
];

// Opcije su primer forme, ne stvarna ponuda.
SD.cakeOptions = {
  occasions: ['Rođendan', 'Venčanje', 'Krštenje', 'Korporativno', 'Drugo'],
  sizes: [{ s: 8 }, { s: 12 }, { s: 16 }, { s: 20 }],
  flavors: ['Čokolada', 'Pistać', 'Malina & vanila', 'Karamel'].map((n) => ({ n })),
  decorations: ['Bez dekoracije', 'Sa natpisom', 'Drugo, u napomeni'].map((n) => ({ n })),
};

SD.PRICE = 'Cena po potvrdi';
SD.fmt = () => SD.PRICE;
SD.byId = (id) => SD.products.find((p) => p.id === id);
