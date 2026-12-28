#!/bin/bash
# Envoie les jeux sur jeux-pei.web.app (ne touche à aucun autre site)
cd ~ && { [ -d jeux/.git ] || git clone -q -b firebase --single-branch https://github.com/ulrichretchnou-ops/tresor-de-la-buse jeux; } && cd jeux && git fetch -q && git reset -q --hard origin/firebase && firebase deploy --only hosting:jeux-pei --project cartable-malin-7c324
