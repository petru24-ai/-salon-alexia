import fs from "node:fs";

const path = "app/siteHtml.tsx";
let text = fs.readFileSync(path, "utf8");
const start = text.indexOf("function miniGallery() {");
const end = text.indexOf("\nfunction reviewsPreview()", start);

if (start < 0 || end < 0) {
  throw new Error("miniGallery boundaries not found");
}

const replacement = String.raw`function miniGallery() {
  return `
    + "`"
    + String.raw`
  <section class="sticky-gallery py-3 bg-ivory-100">
    <div class="grid gap-2 lg:hidden">
      <figure class="w-full"><img src="\${alexiaEventImage}" alt="Sala de evenimente Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="\${alexiaPavilionImage}" alt="Pavilion Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="\${curtePavilionImage1}" alt="Curte Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="\${curteLeaganImage}" alt="Leagan in curtea Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="\${homeGalleryLobbyImage}" alt="Interior Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="\${curteLogoFloriImage}" alt="Logo in curtea Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="\${curteBarImage}" alt="Zona de bar Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
    </div>
    <div class="hidden lg:grid lg:grid-cols-12 gap-2">
      <div class="grid gap-2 lg:col-span-4">
        <figure class="w-full"><img src="\${alexiaEventImage}" alt="Sala de evenimente Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${curtePavilionImage1}" alt="Pavilion in curtea Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${homeGalleryLobbyImage}" alt="Lobby Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${curteLogoFloriImage}" alt="Logo in curtea Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${homeGalleryAlleyImage}" alt="Alee Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
      </div>
      <div class="grid gap-2 lg:sticky lg:top-0 lg:h-screen lg:col-span-4 lg:grid-rows-3">
        <figure class="w-full h-80 lg:h-full"><img src="\${alexiaPavilionImage}" alt="Pavilion Salon Alexia" class="h-full w-full align-bottom object-cover"></figure>
        <figure class="w-full h-80 lg:h-full"><img src="\${curteSalaTerasaImage}" alt="Spatiu de mese in curte" class="h-full w-full align-bottom object-cover"></figure>
        <figure class="w-full h-80 lg:h-full"><img src="\${salonPageSalonImage}" alt="Decor interior Salon Alexia" class="h-full w-full align-bottom object-cover"></figure>
      </div>
      <div class="grid gap-2 lg:col-span-4">
        <figure class="w-full"><img src="\${curteLeaganImage}" alt="Leagan in curtea Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${curtePavilionImage2}" alt="Detaliu pavilion Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${alexiaPrivateImage}" alt="Eveniment privat Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${curteBarImage}" alt="Zona de bar Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="\${alexiaExteriorImage}" alt="Exterior Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
      </div>
    </div>
  </section>`
    + "`"
    + String.raw`;
}
`;

text = text.slice(0, start) + replacement + text.slice(end + 1);
fs.writeFileSync(path, text, "utf8");

