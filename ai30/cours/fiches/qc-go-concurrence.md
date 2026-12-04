# Questions de cours : Go et concurrence

Le CM01 (langage Go) et les points de Go qui servent dans les autres chapitres. À l'examen, Go tombe surtout comme **lecture de code** : prévoir ce qu'affiche un programme, trouver le bug, corriger (A23 Ex 5). Les sorties « Affiche » ci-dessous ont été vérifiées en exécutant le code.

## 1 · Le langage

### Q1. Citer les principes et choix de conception de Go.

<details class="corr"><summary>Voir la réponse</summary>

Langage **compilé**, **fortement typé**, **édition de liens statique**, **multi-paradigme** (impératif, fonctionnel, objet, concurrent), **ramasse-miettes**, format de code standard (`gofmt`), Unicode et closures, promesse de **stabilité** de la syntaxe et des API.

On y trouve : pointeurs, packages et modules, **duck typing** (interfaces implicites), composition, méthodes, cross-compilation. On n'y trouve pas : arithmétique de pointeurs, **exceptions**, **classes ni héritage** (composition à la place). Les generics existent depuis Go 1.18.

Objectifs : applications système et microservices, robustesse, **lisibilité** (25 mots-clés), compilation rapide, programmation **concurrente** et réseau facilitée.

</details>

### Q2. Tableau, slice, map : quelles différences ?

<details class="corr"><summary>Voir la réponse</summary>

- **Tableau** `[5]int` : taille fixe qui fait partie du type, **passé par copie**.
- **Slice** `[]int` : une vue sur un tableau sous-jacent (pointeur + longueur + capacité). Le modifier modifie le tableau. `make` crée, `append` ajoute (réalloue si la capacité est dépassée), `copy` copie.
- **Map** `map[string]int` : dictionnaire **non ordonné**, à créer avec `make`, `delete` supprime, `v, ok := m[k]` teste la présence ; passée par copie de référence (la fonction appelée modifie la même map).

</details>

### Q3. Qu'affiche ce code ?

```go
var tab [5]int
s := tab[1:4]
for i := range s {
    s[i] = 12
}
fmt.Println(s, len(s), cap(s), tab)
s = append(s, 7)
fmt.Println(tab)
```

<details class="corr"><summary>Voir la réponse</summary>

```
[12 12 12] 3 4 [0 12 12 12 0]
[0 12 12 12 7]
```

La slice partage la mémoire de `tab` : écrire dans `s` écrit dans `tab`. Sa capacité est 4 (de l'indice 1 à la fin de `tab`), donc `append` écrit **dans `tab[4]`** sans réallouer. Un second `append` dépasserait la capacité : Go allouerait un nouveau tableau et `s` ne partagerait plus `tab`.

</details>

### Q4. Valeurs zéro, visibilité, `defer`, `panic`.

<details class="corr"><summary>Voir la réponse</summary>

- **Valeur zéro** : une variable non initialisée vaut 0, `""`, `false`, `nil` ; une struct a tous ses champs à leur valeur zéro.
- **Visibilité** : seuls les identifiants qui commencent par une **majuscule** sont exportés hors du package (et visibles par `encoding/json`).
- **`defer`** : exécute l'appel à la **fin de la fonction**, dans l'**ordre inverse** des `defer` (pile). Usage : fermer fichiers, sockets, déverrouiller. `for i := 0; i < 3; i++ { defer fmt.Print(i, " ") }` affiche `2 1 0`.
- **`panic`** arrête l'exécution ; **`recover`**, appelé dans un `defer`, permet de reprendre. Proverbe : « Don't panic ».

</details>

### Q5. Interfaces, composition, méthodes.

<details class="corr"><summary>Voir la réponse</summary>

- Une **méthode** est une fonction avec un récepteur : `func (r *Rectangle) Translate(x, y float64)`. Récepteur pointeur pour modifier la struct.
- Une **interface** liste des méthodes ; un type l'implémente **implicitement** s'il a ces méthodes (**duck typing**, pas de `implements`). Attention : si les méthodes sont sur `*Rectangle`, c'est `&r` qui implémente l'interface, pas `r` (`MoveUp(r1)` ne compile pas, `MoveUp(&r1)` oui).
- **Composition** (pas d'héritage) : on **embarque** des types dans une struct ; leurs champs et méthodes sont promus. `type ColoredRectangle struct { Colored; Rectangle }` a `Color()` et `Translate()`. De même `type SynchronizedInt struct { sync.Mutex; val int }` a `Lock()` et `Unlock()`.
- Interface d'agent du cours : `type Agent interface { Start(); Percept(Environment); Deliberate(); Act(*Environment) }`.

</details>

## 2 · Goroutines et channels

### Q6. Qu'est-ce qu'une goroutine ? Que se passe-t-il quand `main` se termine ?

<details class="corr"><summary>Voir la réponse</summary>

Un « **thread léger** » (green thread) lancé avec le mot-clé `go`. Très rapide à créer, on peut en avoir des milliers ; l'ordonnanceur de Go les répartit sur les threads système. L'**ordre d'exécution est inconnu**.

Quand la goroutine `main` se termine, **tout le programme s'arrête immédiatement**, même si d'autres goroutines n'ont pas fini. D'où `fmt.Scanln()`, `time.Sleep` (mauvaise pratique) ou mieux un `WaitGroup` / un channel pour attendre.

`for i := 0; i < 10; i++ { go Print(i) }` peut afficher les chiffres **dans n'importe quel ordre**, par exemple `7 0 5 3 6 2 8 4 1 9`.

</details>

### Q7. Qu'est-ce qu'un channel ? Différence entre channel bufferisé ou non ?

<details class="corr"><summary>Voir la réponse</summary>

Un **channel** permet la communication (et la synchronisation) entre goroutines, comme un pipe Unix, selon le modèle **CSP** de Hoare. `c := make(chan T)`, envoi `c <- v`, réception `v := <-c`. On peut y passer n'importe quel type.

- **Non bufferisé** (`make(chan int)`) : l'envoi **bloque jusqu'à ce qu'un receveur** le prenne, et inversement : c'est un rendez-vous.
- **Bufferisé** (`make(chan int, n)`) : l'envoi ne bloque que si le buffer (n éléments) est **plein**, la réception si il est **vide**.

`close(c)` ferme le channel ; `for v := range c` lit jusqu'à la fermeture. `select` attend sur plusieurs channels à la fois (avec `time.After` pour un timeout).

</details>

### Q8. Ce programme marche-t-il ?

```go
func main() {
    c := make(chan int)
    c <- 12
    val := <-c
    fmt.Println(val)
}
```

<details class="corr"><summary>Voir la réponse</summary>

Non : `fatal error: all goroutines are asleep - deadlock!`

Le channel n'est pas bufferisé, donc `c <- 12` attend qu'une autre goroutine lise ; il n'y en a aucune, `main` est bloquée pour toujours. Go détecte que **toutes** les goroutines dorment et déclenche un `panic`.

Corrections : `make(chan int, 1)` (le buffer accepte la valeur sans bloquer), ou envoyer depuis une goroutine (`go func() { c <- 12 }()`).

</details>

### Q9. (Ping-pong du CM « Communication ») Dans le `PongAgent`, que se passe-t-il si on enlève le `go` devant `ag.handlePing(req)` ?

<details class="corr"><summary>Voir la réponse</summary>

Le programme **marche encore**, mais le ponger traite les requêtes **une par une** : il ne lit la requête suivante qu'après avoir envoyé la réponse, et cet envoi (channel non bufferisé `req.c`) **bloque tant que le pinger ne l'a pas lue**. On perd la concurrence : un pinger lent bloque tous les autres. Avec `go`, chaque réponse est envoyée dans sa propre goroutine et le ponger retourne tout de suite écouter (« capable de gérer plusieurs messages simultanément »).

</details>

## 3 · Synchronisation

### Q10. Qu'est-ce qu'une *data race* ? Exemple et solutions.

<details class="corr"><summary>Voir la réponse</summary>

Une **data race** (situation de concurrence, course critique) se produit quand plusieurs goroutines accèdent **en même temps** à la même variable et qu'au moins une **écrit**, sans synchronisation.

```go
var n int
func plus1() { n++ }
// 1000 × go plus1() → n vaut souvent moins de 1000
```

`n++` n'est **pas atomique** : lire, ajouter 1, écrire ; deux goroutines peuvent lire la même valeur.

Solutions : un **mutex** (`l.Lock(); n++; l.Unlock()`), `sync/atomic`, ou mieux en Go, **ne pas partager** : confier la variable à une seule goroutine (**microservice**) à qui les autres envoient des messages par channel. Proverbe : *« Don't communicate by sharing memory, share memory by communicating. »* Outil : `go test -race` / `go run -race`.

</details>

### Q11. Que peut afficher ce programme ?

```go
var a, b int
func f() { a = 1; b = 2 }
func g() { print(b); print(a) }
func main() { go f(); g() }
```

<details class="corr"><summary>Voir la réponse</summary>

`00`, `01`, `21` **et même `20`** : sans synchronisation, le compilateur et le processeur peuvent **réordonner** les écritures, et rien ne garantit l'ordre vu par une autre goroutine. g peut voir b = 2 sans voir a = 1. Seuls les channels et le package `sync` créent un ordre « arrive-avant ». Même idée pour le « mauvais pattern » `for !done {}` : la boucle peut ne jamais voir `done = true`, ou voir `done` avant `a`.

</details>

### Q12. Mutex, RWMutex, WaitGroup, Once : à quoi servent-ils ?

<details class="corr"><summary>Voir la réponse</summary>

| Outil | Rôle |
| --- | --- |
| `sync.Mutex` | Exclusion mutuelle : `Lock()` / `Unlock()`, une seule goroutine dans la section critique |
| `sync.RWMutex` | Plusieurs **lecteurs** simultanés (`RLock`) **ou** un seul **rédacteur** (`Lock`) : problème des lecteurs/rédacteurs |
| `sync.WaitGroup` | Attendre la fin de n goroutines : `Add(n)`, `Done()` dans chacune, `Wait()` |
| `sync.Once` | Exécuter un code **une seule fois** (initialisation) : `once.Do(setup)` |

Défauts des mutex (cours) : ralentissent fortement et font perdre le gain de la concurrence, difficiles à maintenir (ne pas oublier `Unlock`, d'où `defer l.Unlock()`), très durs à déboguer. On leur préfère les channels et les microservices.

</details>

### Q13. (TD05) Pourquoi le serveur REST de démonstration utilise-t-il une exclusion mutuelle ?

<details class="corr"><summary>Voir la réponse</summary>

`net/http` traite **chaque requête dans sa propre goroutine**. Le serveur garde un compteur partagé `reqCount` que tous les handlers incrémentent : sans `Lock()` / `Unlock()`, deux requêtes simultanées provoqueraient une **data race**. La struct embarque `sync.Mutex` (composition) et chaque handler verrouille avant de toucher au compteur.

</details>

### Q14. Écrire le pattern « microservice » qui remplace le mutex.

<details class="corr"><summary>Voir la réponse</summary>

```go
var n int

func StartIncService(buffer int) chan int {
    c := make(chan int, buffer)
    go func() {
        for client := range c { // seule cette goroutine touche n
            n++
            _ = client
        }
    }()
    return c
}

// client : cinc <- id   (demande un incrément)
```

Une seule goroutine possède la donnée, les autres lui envoient des requêtes par channel : plus de data race, et le buffer permet aux clients de ne pas attendre.

</details>

## 4 · Temps et contextes

### Q15. `time.After`, `time.Tick`, mesurer une durée.

<details class="corr"><summary>Voir la réponse</summary>

- `time.Duration` est un `int64` en nanosecondes ; constantes `time.Millisecond`, `time.Second`… jusqu'à `time.Hour` (pas de jour, pour éviter les ambiguïtés de calendrier).
- Mesurer : `d := time.Now(); f(); fmt.Println(time.Since(d))`.
- `time.After(d)` renvoie un channel qui reçoit l'heure après d : **timeout** dans un `select`.
- `time.Tick(d)` envoie l'heure toutes les d (lié à `time.Ticker`).
- `time.Sleep(d)` met la goroutine en pause.

</details>

### Q16. À quoi sert un `context.Context` ?

<details class="corr"><summary>Voir la réponse</summary>

À propager entre goroutines des **délais** (deadline, timeout), des **signaux d'annulation** et des valeurs liées à une requête. On le passe en premier argument le long de la chaîne d'appels ; `WithCancel`, `WithDeadline`, `WithTimeout`, `WithValue` créent des contextes dérivés, et **annuler un contexte annule tous ses dérivés**. On ne passe jamais `nil` (utiliser `context.TODO()` ou `context.Background()`).

Exemple du cours : recherche parallèle dans un grand tableau ; la première goroutine qui trouve envoie l'indice, `main` appelle `cancel()`, et les autres, qui testent `case <-ctx.Done(): return` dans un `select`, s'arrêtent (pas de fuite de goroutines). Ton projet l'utilise comme « bouton stop » partagé par tous les agents.

</details>

### Q17. Modules et packages.

<details class="corr"><summary>Voir la réponse</summary>

- `go mod init <chemin>` initialise un **module** (gestion des dépendances et versions, comme npm) ; versions majeur.mineur.patch, les versions majeures sont incompatibles.
- Tous les fichiers d'un même dossier forment **un seul package** ; un exécutable est dans le package `main`.
- Convention : un dossier `cmd/<nom>/` par exécutable (`go install` crée un binaire nommé comme le dossier).
- `go get` récupère un package distant ; `go build`, `go test`, `go run .`.

</details>
