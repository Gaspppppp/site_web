GASPARD CARFANTAN — MINI-SITE DE SPONSORING

Le site est prêt à être personnalisé et publié. La vidéo et le PDF peuvent être ajoutés plus tard.

1) AJOUTER LA VIDÉO
- Ouvre config.js avec un éditeur de texte.
- Remplace VIDEO_URL: "" par l'adresse de ta vidéo YouTube (non répertoriée), Vimeo, ou le chemin d'un MP4 hébergé.
- Exemple : VIDEO_URL: "https://youtu.be/IDENTIFIANT"
- Enregistre et republie le site.
La zone vidéo est déjà en première position après la bannière d'accueil.

2) AJOUTER LE DOSSIER PDF
- Dépose le PDF dans le dossier assets (à créer si besoin).
- Dans config.js, renseigne SPONSORSHIP_PDF: "assets/nom-du-dossier.pdf"
- Enregistre et republie.

3) AJOUTER TON EMAIL
- Dans config.js, renseigne CONTACT_EMAIL avec ton adresse.

4) PHOTO DE FOND
- Crée un dossier nommé assets.
- Ajoute une photo de planche à voile nommée windsurf-hero.jpg.
- Privilégie une photo horizontale de bonne qualité où tu es en action.
Sans cette photo, le site garde son fond bleu nuit.

5) PUBLIER ET CRÉER LE QR CODE
- Publie le dossier du site chez un hébergeur (par exemple Netlify ou un hébergement web classique).
- Une fois l'adresse publique définitive obtenue, crée un QR Code pointant vers cette adresse.
- Important : crée le QR Code seulement après publication. Il restera valable si tu modifies le contenu du site sans changer son adresse.

NOTE SUR LA LECTURE AUTOMATIQUE
Les navigateurs mobiles bloquent souvent la lecture automatique avec le son. La vidéo est donc intégrée avec ses commandes : le visiteur pourra lancer la lecture et activer le son.
