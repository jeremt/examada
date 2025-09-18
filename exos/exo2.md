# Exercice 2 – Le café salvateur ☕

## Contexte

Les alternants commencent la journée. Chaque alternant a un **niveau d’énergie** (un entier positif).  
Une machine à café magique permet d’ajouter **+10 d’énergie** à l’alternant le plus fatigué (celui qui a l’énergie la plus basse).

⚠️ Attention si plusieurs alternants sont aussi fatigués, c'est le premier de la liste qui reçoit le café

## Objectif

Écris un algorithme qui, après **N cafés servis**, renvoie la liste finale des énergies de tous les alternants.

### Entrées :

-   Une liste d’entiers (les énergies initiales)
-   Un entier `N` (le nombre de cafés servis)

### Sortie :

-   Une liste des énergies après distribution

### Exemple :

Energies = [15, 20, 5], N = 2  
Résultat = [15, 20, 25]
