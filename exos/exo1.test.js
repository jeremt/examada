import {describe, it, expect} from "vitest";
import {duelAlternants} from "./exo1";

describe("Exercice 1 - Le duel de stagiaires", () => {
    it("donne la victoire à Alternant A avec un seul élément", () => {
        expect(duelAlternants([5], [3])).toBe("Alternant A");
    });

    it("donne la victoire à Alternant B avec un seul élément", () => {
        expect(duelAlternants([2], [7])).toBe("Alternant B");
    });

    it("donne une égalité parfaite avec un seul élément", () => {
        expect(duelAlternants([10], [10])).toBe("Égalité");
    });

    it("donne une égalité sur plusieurs éléments si les scores sont équilibrés", () => {
        expect(duelAlternants([5, 7, 9], [6, 7, 3])).toBe("Égalité");
    });

    it("donne la victoire à Alternant B sur plusieurs éléments", () => {
        expect(duelAlternants([1, 2, 3], [3, 2, 4])).toBe("Alternant B");
    });

    it("donne une égalité si tout est identique", () => {
        expect(duelAlternants([1, 1, 1], [1, 1, 1])).toBe("Égalité");
    });

    it("gère les valeurs négatives correctement (égalité finale)", () => {
        expect(duelAlternants([-1, -5, 0], [-2, -5, 1])).toBe("Égalité");
    });

    it("donne la victoire à A si A a plus de points malgré égalité partielle", () => {
        expect(duelAlternants([3, 5, 5], [1, 5, 2])).toBe("Alternant A");
    });

    it("donne une égalité si chaque joueur gagne 1 duel", () => {
        expect(duelAlternants([4, 4, 1], [2, 4, 10])).toBe("Égalité");
    });

    it("donne une égalité si A et B ont le même score total", () => {
        expect(duelAlternants([10, 2, 5], [2, 10, 5])).toBe("Égalité");
    });

    it("retourne Égalité si les deux listes sont vides", () => {
        expect(duelAlternants([], [])).toBe("Égalité");
    });
});
