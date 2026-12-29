% Annale A23 Ex I : partition en deux sous-ensembles de même poids
% Xi = 1 si l'objet i est dans A', 0 s'il est dans A\A'
% Requêtes : ?- partition([3,1,1,2,2,1,4,2,3,1]).          (question 1)
%            ?- partition_egale([3,1,1,2,2,1,4,2,3,1]).    (question 2)
%            ?- partition_min([3,1,1,2,2,1,4,2,3,1]).      (question 3)

% Question 1
partition([P0,P1,P2,P3,P4,P5,P6,P7,P8,P9]) :-
    L = [X0,X1,X2,X3,X4,X5,X6,X7,X8,X9],
    fd_domain(L, 0, 1),
    Total is P0+P1+P2+P3+P4+P5+P6+P7+P8+P9,
    S #= P0*X0 + P1*X1 + P2*X2 + P3*X3 + P4*X4
       + P5*X5 + P6*X6 + P7*X7 + P8*X8 + P9*X9,
    2*S #= Total,                      % poids(A') = poids(A\A')
    fd_labeling(L),
    afficher(L, S).

% Question 2 : on ajoute |A'| = |A\A'|, donc 5 objets de chaque côté
partition_egale([P0,P1,P2,P3,P4,P5,P6,P7,P8,P9]) :-
    L = [X0,X1,X2,X3,X4,X5,X6,X7,X8,X9],
    fd_domain(L, 0, 1),
    Total is P0+P1+P2+P3+P4+P5+P6+P7+P8+P9,
    S #= P0*X0 + P1*X1 + P2*X2 + P3*X3 + P4*X4
       + P5*X5 + P6*X6 + P7*X7 + P8*X8 + P9*X9,
    2*S #= Total,
    X0+X1+X2+X3+X4+X5+X6+X7+X8+X9 #= 5,
    fd_labeling(L),
    afficher(L, S).

% Question 3 : on minimise Card = |A'|
partition_min([P0,P1,P2,P3,P4,P5,P6,P7,P8,P9]) :-
    L = [X0,X1,X2,X3,X4,X5,X6,X7,X8,X9],
    fd_domain(L, 0, 1),
    Total is P0+P1+P2+P3+P4+P5+P6+P7+P8+P9,
    S #= P0*X0 + P1*X1 + P2*X2 + P3*X3 + P4*X4
       + P5*X5 + P6*X6 + P7*X7 + P8*X8 + P9*X9,
    2*S #= Total,
    Card #= X0+X1+X2+X3+X4+X5+X6+X7+X8+X9,
    fd_minimize(fd_labeling(L), Card),
    afficher(L, S).

% Affichage des deux sous-ensembles et de leur poids
afficher(L, S) :-
    write('A\'   = '), ecrire(L, 0, 1), write(' poids '), write(S), nl,
    write('A\\A\' = '), ecrire(L, 0, 0), write(' poids '), write(S), nl.

% ecrire(L, I, V) : écrit les indices (à partir de I) des variables égales à V
ecrire([], _, _).
ecrire([V|L], I, V) :- !, write(I), write(' '), I1 is I+1, ecrire(L, I1, V).
ecrire([_|L], I, V) :- I1 is I+1, ecrire(L, I1, V).
