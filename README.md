# NOCTURA — site vitrine (copie statique de la boutique Shopify)

Reproduction en HTML/CSS de la boutique Shopify **NOCTURA** (patch sommeil connecté, marché marocain), conçue et réalisée par **Mohamed Yahya Obbad** dans le cadre de son portfolio en marketing digital.

La boutique d'origine tournait sur Shopify (thème Dawn personnalisé). Cette version statique garde le contenu, la structure et l'identité visuelle, sans dépendre d'un abonnement Shopify.

## Pages
- `index.html` — accueil (hero, produit, fonctionnement, routine, FAQ, réassurance)
- `nos-packs.html` — les 3 packs (Discovery 249 DH, Essential 749 DH, Premium 1 099 DH)
- `packs/discovery.html`, `packs/essential.html`, `packs/premium.html` — fiches produit avec tableau comparatif
- `comment-ca-marche.html`, `notre-technologie.html`, `faq.html`, `notre-vision.html`, `contact.html`

## Ce qui change par rapport à Shopify
- Pas de panier : le bouton « Commander sur WhatsApp » ouvre une conversation avec le message de commande pré-rempli (adapté au paiement à la livraison au Maroc).
- Le formulaire de contact ouvre la messagerie de l'utilisateur.

## Images
Au premier envoi sur GitHub, l'action `.github/workflows/fetch-images.yml` télécharge les images de la boutique Shopify dans `images/` et les ajoute au dépôt. Ensuite le site ne dépend plus de Shopify.

## Mise en ligne
Site 100 % statique : il peut être publié tel quel avec GitHub Pages ou Cloudflare Pages (aucune commande de build).

## Compétences mises en œuvre
Création de boutique e-commerce Shopify, structure de pages produit, SEO on-page (titres et meta descriptions par page), GEO (contenu FAQ structuré, réponses claires et citables), réassurance et conversion pour le marché marocain.
