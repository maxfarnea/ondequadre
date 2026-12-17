---
title: Onde Quadre
description: "Blog di Max Farnea su musica, codice creativo, circuit bending e fai da te elettronico."
---

# Onde Quadre

Blog di Max Farnea su musica, codice creativo, circuit bending e fai da te elettronico.

[Indice per categorie](categorie.md)

---

```dataview
TABLE date, category, description
FROM "" 
WHERE file.name != "index" AND author = "Max Farnea" AND !contains(file.name, ".en")
SORT date DESC
```
