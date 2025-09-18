# Exercice 1 – Le duel de stagiaires

Deux alternants se battent pour le dernier bureau près de la fenêtre.
Chacun a une **puissance d’attaque** (liste d’entiers). Ils s’affrontent en 1v1 :

-   On compare le premier élément des deux listes → le plus grand gagne 1 point.
-   Puis le 2ᵉ contre le 2ᵉ, etc.
-   Si égalité → 0 point.

Écris un algorithme qui détermine le vainqueur (ou égalité).

-   Entrées :

    -   deux listes d’entiers de même taille

-   Sortie :
    -   `"Alternant A"`, `"Alternant B"` ou `"Égalité"`

Exemple :

A = [5,7,9]  
B = [6,7,3]  
Résultat = "Alternant A"
