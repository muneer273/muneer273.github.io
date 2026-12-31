# Publiser porteføljen din

**1. Pakk ut ZIP-filen.** Åpne Muneer-Portfolio og dobbeltklikk på index.html.

**2. Opprett repository:** https://github.com/new
- Repository name: muneer273.github.io
- Public
- Ikke legg til README, .gitignore eller license.

Hvis du allerede har et repository med dette navnet, sjekk innholdet før du gjør endringer.

**3. Åpne CMD inne i Muneer-Portfolio.** Skriv dir; du skal se index.html, style.css, script.js og assets. Ikke kjør fra C:\.

```cmd
git init
git add .
git status
git commit -m "Initial personal portfolio"
git branch -M main
git remote add origin https://github.com/muneer273/muneer273.github.io.git
git push -u origin main
```

**4. Aktiver GitHub Pages:** Settings → Pages → Deploy from a branch → main → / (root) → Save.

**5. Åpne nettsiden etter at publiseringen er ferdig:** https://muneer273.github.io

**6. Legg URL-en i CV / LinkedIn når du har kontrollert den.** Nettsiden inneholder ikke en aktiv backend. For Live Demo av Deskline, ArenaX eller DocuMind må hvert prosjekt publiseres separat.

**Viktig:** Se gjennom nettstedet og den offentlige CV-en før publisering. Telefon, e-post og referansepersoners kontaktopplysninger er tatt ut av den offentlige kopien. GitHub og LinkedIn er kontaktkanalene.
