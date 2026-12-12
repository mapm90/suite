import { chromium } from "playwright";

// Si tu carpeta medias no está en src/, cambia esta ruta
const DIR = "src/medias";

const sitios = [
  ["https://parquegrande.lastribusdelparque.es/", "preview parquegrande.png"],
  ["https://parquedelagua.lastribusdelparque.es/", "preview parquedelagua.png"],
  ["https://belenzaragoza2026.lastribusdelparque.es/", "preview belenzaragoza2026.png"],
  ["https://vdmm-services.vercel.app/", "vdmm-services.png"],
  ["https://smscard.vercel.app/", "unidos.png"],
  ["https://geo-clima.vercel.app/", "previw geoclima.png"],
  ["https://caloriesreduct.vercel.app/", "previw calorias.png"],
  ["https://bmicalculators.vercel.app/", "previw calculadora IMC.png"],
  ["https://supcalculator.vercel.app/", "previw calc.png"],
  ["https://playamusic.vercel.app/", "preview playmusic.png"],
  ["https://databetwen.vercel.app/", "previw data calc.png"],
  ["https://andamios-y-montacargas.vercel.app/", "preview andamios.png"],
  
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

for (const [url, archivo] of sitios) {
  try {
    const res = await page.goto(url, { waitUntil: "load", timeout: 30000 });
    if (!res?.ok()) throw new Error(`respuesta ${res?.status()}`);
    await page.waitForTimeout(3000); // margen para datos y animaciones
    await page.screenshot({ path: `${DIR}/${archivo}` });
    console.log("OK   ", archivo);
  } catch (e) {
    console.log("FALLO", archivo, e.message);
  }
}

await browser.close();