% Annale A25 Ex I : sel et moutarde (Lewis Carroll)
% XS = 1 si X prend du sel, XM = 1 si X prend de la moutarde
% B = Barnabé, C = Casimir, D = Désiré, L = Ludovic, M = Martial
% Requête : ?- sel_et_moutarde.
sel_et_moutarde :-
    Vars = [BS,BM, CS,CM, DS,DM, LS,LM, MS,MM],
    fd_domain(Vars, 0, 1),
    % Barnabé
    BS #<=> (CS + CM #= 1),
    BM #<=> ((DS + DM #= 0) ## (MS + MM #= 2)),
    % Casimir
    CS #<=> ((BS + BM #= 1) ## (MS + MM #= 0)),
    CM #<=> ((DS + DM #= 2) #\/ (LS + LM #= 2)),
    % Désiré
    DS #<=> ((BS + BM #= 0) ## (CS + CM #= 2)),
    DM #<=> ((LS + LM #= 0) #\/ (MS + MM #= 0)),
    % Ludovic
    LS #<=> ((BS + BM #= 0) #\/ (DS + DM #= 0)),
    LM #<=> ((CS + CM #= 0) #\/ (MS + MM #= 0)),
    % Martial
    MS #<=> ((BS + BM #= 2) #\/ (LS + LM #= 2)),
    MM #<=> ((CS + CM #= 1) #\/ (DS + DM #= 1)),
    fd_labeling(Vars),
    afficher('Barnabé', BS, BM),
    afficher('Casimir', CS, CM),
    afficher('Désiré',  DS, DM),
    afficher('Ludovic', LS, LM),
    afficher('Martial', MS, MM).

afficher(Nom, Sel, Moutarde) :-
    write(Nom), write(' : sel = '), write(Sel),
    write(', moutarde = '), write(Moutarde), nl.
