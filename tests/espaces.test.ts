// Espaces insécables : src/lib/espaces.mjs. Lancer avec : npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { espacesInsecables, espacesInsecablesHtml } from '../src/lib/espaces.mjs';

test('la ponctuation double et les guillemets restent collés au mot', () => {
  assert.equal(espacesInsecables('Qui ? « Moi » : 60 % ; oui !'), 'Qui ? « Moi » : 60 % ; oui !');
});

test('les balises, attributs, scripts et styles ne changent pas', () => {
  const html = '<a title="a : b" href="/x?q=1">Voir : ici</a><script>a ? b : c</script><style>a { b : c }</style>';
  assert.equal(espacesInsecablesHtml(html), html.replace('Voir : ici', 'Voir : ici'));
});

test('la ponctuation juste après une balise est aussi traitée', () => {
  assert.equal(espacesInsecablesHtml('<b>Durée</b> : 3 ans'), '<b>Durée</b> : 3 ans');
});
