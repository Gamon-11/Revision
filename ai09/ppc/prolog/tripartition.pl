% Annale A21 Ex II : tripartition {A, B, C}
% Ai = 1 si l'item i est dans A, Bi = 1 s'il est dans B ; sinon il est dans C
% Requête : ?- tripartition(LA, LB, Z).
tripartition([A1,A2,A3,A4,A5,A6], [B1,B2,B3,B4,B5,B6], Z) :-
    LA = [A1,A2,A3,A4,A5,A6],
    LB = [B1,B2,B3,B4,B5,B6],
    fd_domain(LA, 0, 1),
    fd_domain(LB, 0, 1),
    % chaque item est dans un seul sous-ensemble : pas à la fois dans A et dans B
    A1 + B1 #=< 1, A2 + B2 #=< 1, A3 + B3 #=< 1,
    A4 + B4 #=< 1, A5 + B5 #=< 1, A6 + B6 #=< 1,
    % capacités : alpha = 2 pour A, beta = 3 pour B
    A1 + 2*A2 + A3 + 2*A4 + 2*A5 + 2*A6 #=< 2,
    2*B1 + B2 + 3*B3 + 3*B4 + 2*B5 + 2*B6 #=< 3,
    % A, B et C non vides (définition d'une partition)
    A1 + A2 + A3 + A4 + A5 + A6 #>= 1,
    B1 + B2 + B3 + B4 + B5 + B6 #>= 1,
    A1+A2+A3+A4+A5+A6 + B1+B2+B3+B4+B5+B6 #=< 5,
    % objectif
    Z #= 5*A1 + 3*A2 + 4*A3 + 2*A4 + 8*A5 + 7*A6
       + 5*B1 + 6*B2 + 5*B3 + 6*B4 + 5*B5 + 5*B6,
    append(LA, LB, L),
    fd_maximize(fd_labeling(L), Z).
