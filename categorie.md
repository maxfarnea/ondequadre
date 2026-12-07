---
title: Categorie
description: "Tutti i post di Onde Quadre raggruppati per categoria, in ordine alfabetico."
---

# Categorie

```dataview
TABLE rows.file.link AS "Post"
FROM ""
WHERE author = "Max Farnea" AND !contains(file.name, ".en") AND file.name != "index" AND file.name != "categorie"
GROUP BY category
SORT category ASC
```
