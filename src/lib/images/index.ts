// Mapa název (bez přípony) -> base64 JPEG.
// POZOR: importovat jen na serveru (route handler src/app/img/[name]/route.ts),
// nikdy z klientských komponent – jinak by se base64 data dostala do JS bundlu.
//
// Přidání dalšího obrázku:
//   1) vytvořit modul src/lib/images/<nazev>.ts s `export default "<base64 JPEG>";`
//   2) zapsat ho do mapy níže
// Obrázek je pak dostupný na /img/<nazev>.jpg
import petrKupka from "./petr-kupka";

export const images = new Map<string, string>([
  ["petr-kupka", petrKupka],
]);
