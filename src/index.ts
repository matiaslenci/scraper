import { chromium } from "@playwright/test";

const URL = "https://servicios.santotome.gob.ar:8443/liquidacionesweb/";
const accessCode = "13653";

async function main() {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();

    await page.goto(URL);

    // Esperar que el campo esté disponible
    await page.waitForSelector("#nroCuenta");

    await page.fill("#nroCuenta", accessCode);
    await page.click("text=Buscar Liquidaciones"); // o el selector del botón real

    // Esperar que la tabla esté presente
    await page.waitForSelector("#divTablaLiquidacionesTUR table");

    // Buscar el contenido de la columna "Monto" del 2º vencimiento de la primera fila de datos
    const montoSegundoVenc = await page.textContent(
      "#divTablaLiquidacionesTUR table tr.fila td:nth-child(6)"
    );

    console.log("Monto del segundo vencimiento:", montoSegundoVenc?.trim());
    // await page.waitForTimeout(10000);
  } catch (error) {
    console.error("Error al obtener la tasa:", error);
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
