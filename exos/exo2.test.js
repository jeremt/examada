// exo1.test.ts
import {describe, it, expect} from "vitest";
import {distribuerCafes} from "./exo2";

describe("Exercice 1 - Le café salvateur", () => {
    it("ajoute des cafés correctement", () => {
        expect(distribuerCafes([15, 20, 5], 2)).toEqual([25, 20, 15]);
        expect(distribuerCafes([2, 40, 20, 5], 5)).toEqual([22, 40, 30, 25]);
    });

    it("ne modifie pas si N=0 ou le tableau est vide", () => {
        expect(distribuerCafes([10, 5], 0)).toEqual([10, 5]);
        expect(distribuerCafes([], 5)).toEqual([]);
    });

    it("donne tous les cafés au plus fatigué", () => {
        expect(distribuerCafes([1, 100, 50], 3)).toEqual([31, 100, 50]);
    });
});
