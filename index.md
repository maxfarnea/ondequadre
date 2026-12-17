---
title: Onde Quadre
description: "Blog di Max Farnea su musica elettronica, codice creativo, circuit bending e autocostruzione."
---

# Onde Quadre

Blog di Max Farnea su musica elettronica, codice creativo, circuit bending e autocostruzione.

[Indice per categorie](categorie.md)

---

```dataview
TABLE date, category, description
FROM "" 
WHERE file.name != "index" AND author = "Max Farnea" AND !contains(file.name, ".en")
SORT date DESC
```
