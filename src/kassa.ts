// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { KassaRad, Order, Sokbar } from "./typer";
import { momsSats1, momsSats2, mangdRabatt, rabattMangd, studentRabatt, vanRabatt, vanTroskel } from "./konstanter";

let kvittonummer: number = 0;

export function nollstallKvittonummer(): void {
  kvittonummer = 0;
}

export function beraknaOrder(kvittoRader: KassaRad[], kundTyp: string): Order {
  let delsumma: number = 0;
  let moms: number = 0;
  let rabatt: number = 0;
  const rader: { namn: string; summa: number }[] = [];
  for (let i: number = 0; i < kvittoRader.length; i++) {
    let rad: KassaRad = kvittoRader[i];
    let radPris: number = rad.pris * rad.antal;
    if (rad.antal >= rabattMangd) {
      radPris = radPris - radPris * mangdRabatt;
    }
    delsumma = delsumma + radPris;
    if (rad.kategori === "present") {
      moms = moms + radPris * momsSats1 / (1 + momsSats1);
    } else {
      if (rad.kategori === "bakverk") {
        moms = moms + radPris * momsSats2 / (1 + momsSats2);
      } else {
        if (rad.kategori === "lunch") {
          moms = moms + radPris * momsSats2 / (1 + momsSats2);
        } else {
          if (rad.kategori === "dryck") {
            moms = moms + radPris * momsSats2 / (1 + momsSats2);
          } else {
            moms = moms + radPris * momsSats1 / (1 + momsSats1);
          }
        }
      }
    }
    rader.push({ namn: rad.namn, summa: Math.round(radPris * 100) / 100 });
  }
  if (kundTyp === "STUDENT") {
    rabatt = delsumma * studentRabatt;
  } else if (kundTyp === "VÄNNER") {
    if (delsumma >= vanTroskel) {
      rabatt = delsumma * vanRabatt;
    } else {
      rabatt = 0;
    }
  } else {
    rabatt = 0;
  }
  let rabatteradMoms: number = moms - moms * (rabatt / delsumma);
  if (delsumma === 0) {
    rabatteradMoms = 0;
  }
  const total: number = delsumma - rabatt;
  return {
    delsumma: Math.round(delsumma * 100) / 100,
    rabatt: Math.round(rabatt * 100) / 100,
    moms: Math.round(rabatteradMoms * 100) / 100,
    total: Math.round(total * 100) / 100,
    rader: rader,
  };
}

export function skapaKvitto(kvittoRader: KassaRad[], kundTyp: string): string {
  kvittonummer = kvittonummer + 1;
  const order: Order = beraknaOrder(kvittoRader, kundTyp);
  let kvittoText: string = "KAFÉ KARDEMUMMA\n";
  kvittoText = kvittoText + "Kvitto nr " + (kvittonummer < 10 ? "00" + kvittonummer : kvittonummer < 100 ? "0" + kvittonummer : kvittonummer) + "\n";
  kvittoText = kvittoText + "----------------\n";
  for (let i: number = 0; i < order.rader.length; i++) {
    let radPris: string = order.rader[i].summa.toFixed(2).replace(".", ",");
    kvittoText = kvittoText + order.rader[i].namn + ": " + radPris + " kr\n";
  }
  kvittoText = kvittoText + "----------------\n";
  kvittoText = kvittoText + "Delsumma: " + order.delsumma.toFixed(2).replace(".", ",") + " kr\n";
  if (order.rabatt > 0) {
    kvittoText = kvittoText + "Rabatt: -" + order.rabatt.toFixed(2).replace(".", ",") + " kr\n";
  }
  kvittoText = kvittoText + "Varav moms: " + order.moms.toFixed(2).replace(".", ",") + " kr\n";
  kvittoText = kvittoText + "Att betala: " + order.total.toFixed(2).replace(".", ",") + " kr";
  return kvittoText;
}

export function sokRatter<T extends Sokbar>(meny: T[], rattNamn: string, kategori?: string | null): T[] {
  const ratter: T[] = [];
  const trimmatNamn: string = rattNamn.trim().toLowerCase();
  for (let i: number = 0; i < meny.length; i++) {
    let ok: boolean = true;
    if (trimmatNamn != "") {
      if (meny[i].namn.toLowerCase().indexOf(trimmatNamn) === -1) {
        ok = false;
      }
    }
    if (kategori != undefined && kategori != "alla") {
      if (meny[i].kategori != kategori) {
        ok = false;
      }
    }
    if (ok) {
      ratter.push(meny[i]);
    }
  }
  for (let a: number = 0; a < ratter.length; a++) {
    for (let b: number = a + 1; b < ratter.length; b++) {
      if (ratter[a].namn.localeCompare(ratter[b].namn, "sv") > 0) {
        let tmp: T = ratter[a];
        ratter[a] = ratter[b];
        ratter[b] = tmp;
      }
    }
  }
  return ratter;
}
