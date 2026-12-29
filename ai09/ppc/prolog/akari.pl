% Annale A15 Ex I : Akari. Xij = 1 si une ampoule est en ligne i, colonne j, 0 sinon
% Cases noires : (2,2)=4, (2,4), (3,4)=2, (4,1)=0, (4,3). Les 20 autres sont blanches.
% Requête : ?- akari(L).
akari([X11,X12,X13,X14,X15,
       X21,    X23,    X25,
       X31,X32,X33,    X35,
           X42,    X44,X45,
       X51,X52,X53,X54,X55]) :-
    L = [X11,X12,X13,X14,X15, X21,X23,X25, X31,X32,X33,X35,
         X42,X44,X45, X51,X52,X53,X54,X55],
    fd_domain(L, 0, 1),
    % Famille 2 : cases noires numérotées
    X12 + X21 + X23 + X32 #= 4,          % case (2,2), numéro 4
    X33 + X35 + X44 #= 2,                % case (3,4), numéro 2
    X31 + X42 + X51 #= 0,                % case (4,1), numéro 0
    % Famille 3 : au plus une ampoule par segment horizontal...
    X11 + X12 + X13 + X14 + X15 #=< 1,   % ligne 1
    X31 + X32 + X33 #=< 1,               % ligne 3, à gauche de la case 2
    X44 + X45 #=< 1,                     % ligne 4, à droite de la case noire
    X51 + X52 + X53 + X54 + X55 #=< 1,   % ligne 5
    % ... et par segment vertical
    X11 + X21 + X31 #=< 1,               % colonne 1, au-dessus de la case 0
    X32 + X42 + X52 #=< 1,               % colonne 2, sous la case 4
    X13 + X23 + X33 #=< 1,               % colonne 3, au-dessus de la case noire
    X44 + X54 #=< 1,                     % colonne 4, sous la case 2
    X15 + X25 + X35 + X45 + X55 #=< 1,   % colonne 5
    % Famille 1 : chaque case blanche est éclairée
    % (somme de son segment horizontal et de son segment vertical, elle comprise)
    X11+X12+X13+X14+X15 + X21+X31 #>= 1,            % (1,1)
    X11+X12+X13+X14+X15 #>= 1,                      % (1,2) et (1,4)
    X11+X12+X13+X14+X15 + X23+X33 #>= 1,            % (1,3)
    X11+X12+X13+X14+X15 + X25+X35+X45+X55 #>= 1,    % (1,5)
    X21 + X11+X31 #>= 1,                            % (2,1)
    X23 + X13+X33 #>= 1,                            % (2,3)
    X25 + X15+X35+X45+X55 #>= 1,                    % (2,5) et (3,5)
    X31+X32+X33 + X11+X21 #>= 1,                    % (3,1)
    X31+X32+X33 + X42+X52 #>= 1,                    % (3,2)
    X31+X32+X33 + X13+X23 #>= 1,                    % (3,3)
    X42 + X32+X52 #>= 1,                            % (4,2)
    X44+X45 + X54 #>= 1,                            % (4,4)
    X44+X45 + X15+X25+X35+X55 #>= 1,                % (4,5)
    X51+X52+X53+X54+X55 #>= 1,                      % (5,1) et (5,3)
    X51+X52+X53+X54+X55 + X32+X42 #>= 1,            % (5,2)
    X51+X52+X53+X54+X55 + X44 #>= 1,                % (5,4)
    X51+X52+X53+X54+X55 + X15+X25+X35+X45 #>= 1,    % (5,5)
    fd_labeling(L).
