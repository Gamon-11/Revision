# Questions de cours : communication multi-agent, REST et JSON

Le CM « Communication multi-agent en Go » et les questions REST des annales P18 et P19. Ce sont des questions courtes, souvent faciles à gagner si on a les bons mots-clés.

## 1 · Systèmes répartis

### Q1. Système centralisé ou réparti : définitions, avantages, inconvénients.

<details class="corr"><summary>Voir la réponse</summary>

- **Centralisé** : tout (code, mémoire, processeur, périphériques) est sur une même machine, accessible directement par le programme.
- **Réparti** : des entités qui **ne partagent pas toutes leurs ressources** mais **communiquent** ; pour l'utilisateur, c'est une seule entité qui s'exécute de façon concurrente.

**Avantages** du réparti : partage de ressources, concurrence, **passage à l'échelle**, **tolérance aux pannes**, transparence (localisation, accès, hétérogénéité, migration, réplication).

**Inconvénients** : pannes et problèmes réseau, **pas d'horloge commune** (synchronisation), hétérogénéité (matériel, OS, langages), accès concurrents aux ressources.

</details>

### Q2. Citer des modes de communication réseau usuels.

<details class="corr"><summary>Voir la réponse</summary>

- **Client-serveur** : sockets TCP, UDP, Unix ; WebSockets.
- **RPC** (appel de procédure à distance) : Sun-RPC, XML-RPC / JSON-RPC, gRPC.
- **Objets répartis** : Java RMI, CORBA.
- **Services web / SOA** : SOAP, **REST**.
- Web Workers.

En Go, entre goroutines d'un même programme : les **channels** (communication asynchrone par messages, envois et réceptions bloquants, bufferisables, `select`).

</details>

### Q3. Écrire le squelette d'un serveur TCP en Go qui sert plusieurs clients.

<details class="corr"><summary>Voir la réponse</summary>

```go
l, err := net.Listen("tcp", "localhost:8888")
if err != nil { log.Fatal(err) }
defer l.Close()
for {
    conn, err := l.Accept() // bloquant : attend un client
    if err != nil { log.Fatal(err) }
    go HandleRequest(conn)  // une goroutine par client
}
```

`HandleRequest` lit dans `conn` (`conn.Read(buf)`), répond (`conn.Write`) et ferme (`defer conn.Close()`). Le `go` permet de servir plusieurs clients **en parallèle** : sans lui, un client lent bloque tous les autres. Côté client : `net.Dial("tcp", "localhost:8888")`.

</details>

## 2 · REST

### Q4. Qu'est-ce que REST ? Pourquoi dit-on qu'un serveur REST est « orienté ressources » ? (P18)

<details class="corr"><summary>Voir la réponse</summary>

**REST** (*Representational State Transfer*) : on fournit un service en client-serveur **au-dessus de HTTP** :

- chaque **ressource** (un défaut, un scrutin, un produit) est identifiée par une **URL** (`/produits/12`) ;
- on agit dessus avec la **sémantique des verbes HTTP** (GET, POST, PUT, DELETE…) ;
- le résultat est donné par les **codes HTTP** (2xx succès, 4xx erreur client, 5xx erreur serveur) ;
- on échange une **représentation** de la ressource (souvent JSON) ;
- le service est **sans état** : chaque requête contient tout ce qu'il faut, le serveur ne garde pas trace de la conversation.

« Orienté ressources » : l'API est organisée autour des **objets manipulés** (des noms : `/defauts`, `/defauts/{id}`), pas autour d'actions (des verbes comme `/creerDefaut`) ; les actions sont portées par les verbes HTTP.

</details>

### Q5. (P18) Donner quatre opérations sur ces ressources.

<details class="corr"><summary>Voir la réponse</summary>

| Verbe | Opération (CRUD) | Exemple | Code typique |
| --- | --- | --- | --- |
| **POST** | créer | `POST /scrutins` | 201 Created |
| **GET** | lire (liste ou une ressource) | `GET /scrutins/12` | 200 OK, 404 |
| **PUT** (ou PATCH) | remplacer (modifier) | `PUT /scrutins/12` | 200 / 204 |
| **DELETE** | supprimer | `DELETE /scrutins/12` | 200 / 204 |

GET est **sûr** (ne modifie rien) ; GET, PUT et DELETE sont **idempotents** (les répéter donne le même état), POST non.

</details>

### Q6. (P18) Quelle caractéristique permet d'envoyer des opérations différentes sur la même URL ?

<details class="corr"><summary>Voir la réponse</summary>

C'est le **verbe HTTP** qui distingue les opérations sur une même URL : `GET /defauts/12` lit, `DELETE /defauts/12` supprime. Côté serveur, il faut associer à une même route **une méthode différente par verbe**.

- En **Java** (Spring Boot, JAX-RS), on le fait avec des **annotations** : `@GetMapping("/defauts/{id}")`, `@DeleteMapping("/defauts/{id}")` (ou `@GET`, `@DELETE` + `@Path`). C'est la caractéristique du langage attendue.
- En **Go ≥ 1.22**, le motif de route contient le verbe : `mux.HandleFunc("GET /defauts/{id}", h.get)` et `mux.HandleFunc("DELETE /defauts/{id}", h.del)` ; on lit le paramètre avec `r.PathValue("id")`.

</details>

### Q7. (P19) Lister des ressources, accéder à une ressource, détruire une ressource : proposer un adressage et la nature des opérations.

<details class="corr"><summary>Voir la réponse</summary>

| Besoin | Requête | Réponse |
| --- | --- | --- |
| Liste des ressources | `GET /ressources` | 200 + tableau JSON |
| Une ressource | `GET /ressources/{id}` | 200 + objet JSON, ou 404 |
| Détruire une ressource | `DELETE /ressources/{id}` | 204 (ou 200), ou 404 |

**Contrôleur** (Spring Boot, adaptable en Go) : une classe annotée `@RestController` avec `@RequestMapping("/ressources")`, et une méthode par opération (`@GetMapping`, `@GetMapping("/{id}")`, `@DeleteMapping("/{id}")`) qui reçoit l'identifiant par `@PathVariable`, appelle un **service** (logique métier) qui accède aux données, et renvoie l'objet (sérialisé en JSON) avec le bon code HTTP. En Go : une struct serveur avec un handler par route enregistré sur un `http.ServeMux`.

</details>

### Q8. Écrire un handler REST en Go qui reçoit un JSON et répond en JSON.

<details class="corr"><summary>Voir la réponse</summary>

```go
type VoteRequest struct {
    AgentID  string `json:"agent-id"`
    BallotID string `json:"ballot-id"`
    Prefs    []int  `json:"prefs"`
}

type Server struct {
    sync.Mutex             // les handlers tournent en parallèle
    votes map[string][]int
}

func (s *Server) vote(w http.ResponseWriter, r *http.Request) {
    var req VoteRequest
    if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest) // 400
        return
    }
    s.Lock()
    defer s.Unlock()
    if _, deja := s.votes[req.AgentID]; deja {
        w.WriteHeader(http.StatusForbidden) // 403 : vote déjà effectué
        return
    }
    s.votes[req.AgentID] = req.Prefs
    w.WriteHeader(http.StatusOK)
}

// mux := http.NewServeMux(); mux.HandleFunc("POST /vote", srv.vote)
// http.ListenAndServe(":8080", mux)
```

C'est le format de l'API du serveur de vote du TD : `/new_ballot` (201), `/vote` (200, 400, 403, 503 si deadline dépassée), `/result` (200, 425 *Too Early*, 404). Côté client : `http.Post(url, "application/json", bytes.NewBuffer(data))`, puis `defer resp.Body.Close()` et lecture du corps.

</details>

## 3 · JSON

### Q9. Sérialiser et désérialiser en Go : pièges.

<details class="corr"><summary>Voir la réponse</summary>

- `json.Marshal(v)` → `[]byte` ; `json.Unmarshal(data, &v)` (passer un **pointeur**).
- Seuls les champs **exportés** (majuscule) sont (dé)sérialisés : un champ `id string` est ignoré.
- **Tags** pour renommer : `` `json:"nom"` ``, ignorer : `` `json:"-"` ``, omettre si vide : `` `json:"age,omitempty"` ``.
- Une slice **nil** est codée `null`, une slice vide créée avec `make([]int, 0)` est codée `[]`.
- Correspondances : bool ↔ booléen, float64 ↔ nombre, string ↔ chaîne, `[]interface{}` ↔ tableau, `map[string]interface{}` ↔ objet, nil ↔ null.

Exemple vérifié : `Person{Name: "Fring", Age: 0}` avec les tags `json:"nom"` et `json:"age,omitempty"` donne `{"nom":"Fring"}`.

</details>

### Q10. Pourquoi JSON ? Ses types ?

<details class="corr"><summary>Voir la réponse</summary>

*JavaScript Object Notation* (2002, RFC 8259, type MIME `application/json`) : format **texte**, plus lisible et compact que XML, désérialisable presque directement en JavaScript, Python, Perl. Types : **objet** `{"clé": valeur}`, **chaîne**, **nombre** (réel), **booléen**, **tableau**, **null**. Autres formats : BSON, YAML, TOML, gob (binaire Go).

</details>
