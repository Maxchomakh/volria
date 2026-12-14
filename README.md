# VOLRIA

[![Tests](https://github.com/Maxchomakh/volria/actions/workflows/tests.yml/badge.svg)](https://github.com/Maxchomakh/volria/actions/workflows/tests.yml)
[![Slither](https://github.com/Maxchomakh/volria/actions/workflows/slither.yml/badge.svg)](https://github.com/Maxchomakh/volria/actions/workflows/slither.yml)
[![Etherscan vérifié](https://img.shields.io/badge/Etherscan-code%20v%C3%A9rifi%C3%A9-21325b)](https://etherscan.io/address/0xE22A0D6e66CEe90F3A5c7C2e043781f4B1f1e6da#code)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

VOLRIA est un token ERC-20 éducatif, déployé sur le réseau Ethereum, avec son code source public.

## Caractéristiques

- Nom : VOLRIA (symbole VOLRIA)
- Supply maximum : 1 000 000 000
- Licence : MIT

## Installation

Pré-requis : Node.js et npm.

```bash
git clone https://github.com/Maxchomakh/volria.git
cd volria
npm install
```

## Configuration

Copie le fichier d'exemple et renseigne tes propres valeurs :

```bash
cp .env.example .env
```

Le fichier `.env` contient des clés privées. Ne le partage jamais et ne le commite jamais.

## Tests

```bash
npx hardhat test
```

## Déploiement

Le déploiement sur un réseau réel coûte de l'argent et est irréversible. Teste toujours sur un réseau de test (Sepolia) avant tout déploiement réel.

## Feuille de route

Cette feuille de route est indicative. Aucun prix, listing ou rendement n'est garanti.

**Q4 2026 (en cours) – Présence et transparence**
- [x] Contrat sur Ethereum mainnet
- [x] Code public sous licence MIT
- [x] Site officiel et contact
- [ ] Répartition du supply sur le site
- [ ] Demande Etherscan en attente

**Q1 2027 – Sécurité**
- [ ] Authentification à deux facteurs
- [ ] Préparation de l'audit
- [ ] Réponses à Etherscan

**Q2 2027 – Vérification**
- [ ] Relecture indépendante du contrat
- [ ] Publication du rapport d'audit
- [ ] Gestion de la trésorerie

**Q3 2027 – Information**
- [ ] Calendrier de mises à jour
- [ ] Ajout à MetaMask
- [ ] Étude des frais, après audit

**Q4 2027 – Cadre et bilan**
- [ ] Obligations légales par pays
- [ ] Bilan annuel

Le contrat n'a pas été audité et le créateur détient la majorité du supply. Détails dans [docs/roadmap.html](docs/roadmap.html).

## Sécurité

Fonctionnement du contrat, pouvoirs du propriétaire, précautions sur les autorisations et vérification sur Etherscan : voir [docs/securite.html](docs/securite.html).

Le contrat est analysé automatiquement par les tests et par Slither à chaque modification. Pour signaler une faille : voir [SECURITY.md](SECURITY.md).

## Avertissement

Ce projet est éducatif. Il n'offre aucune garantie et ne constitue pas un conseil financier. Lis le code avant de l'utiliser.

## Contact

Adresse officielle : contact@volria.online

## Licence

Ce projet est distribué sous licence MIT. Voir le fichier LICENSE.