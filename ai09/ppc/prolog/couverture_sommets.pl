% Annales P18 Ex 1 et A18 Ex I : couverture de sommets de cardinal minimal
% Xi = 1 si le sommet i est dans S, 0 sinon. Requête : ?- couverture(L, Card).
couverture([X1,X2,X3,X4,X5], Card) :-
    L = [X1,X2,X3,X4,X5],
    fd_domain(L, 0, 1),
    % une contrainte par arête : au moins une des deux extrémités est dans S
    X1 + X2 #>= 1,
    X1 + X4 #>= 1,
    X2 + X3 #>= 1,
    X2 + X4 #>= 1,
    X2 + X5 #>= 1,
    X3 + X4 #>= 1,
    X4 + X5 #>= 1,
    % objectif : le nombre de sommets choisis
    Card #= X1 + X2 + X3 + X4 + X5,
    fd_minimize(fd_labeling(L), Card).
