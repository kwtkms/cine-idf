// VF ou VOST ? Partage par le scraper (qui l'ecrit) et par `npm run verify`
// (qui la controle).

/** Langue de la seance, telle que l'app l'affiche.
 *
 * - DUBBED (double) et LOCAL (film francais) : VF.
 * - ORIGINAL (version originale) : VOST, sauf si le francais est la SEULE langue
 *   du film : la « version originale » d'un film francais est en francais.
 *
 * AlloCine liste toutes les langues entendues dans un film, par ordre
 * alphabetique : « In the Mood for Love » est CANTONESE + FRENCH, « Fatherland »
 * ENGLISH + FRENCH + GERMAN. Voir du francais dans la liste ne dit donc pas que
 * le film est en francais : c'etait l'erreur jusqu'au 22/12/2026, 48 seances en
 * VO affichees « VF » ce jour-la. L'etiquette de sous-titrage, elle, manque une
 * fois sur trois : on ne s'en sert que pour un film uniquement francais.
 */
export function versionOf(showtime, languages = []) {
  const soustitre = (showtime.tags || []).some((t) => t.startsWith('Localization.Subtitle.'));
  const toutFrancais = languages.length > 0 && languages.every((l) => l === 'FRENCH');
  switch (showtime.diffusionVersion) {
    case 'ORIGINAL': return toutFrancais && !soustitre ? 'VF' : 'VOST';
    case 'DUBBED':
    case 'LOCAL': return 'VF';
    default: return soustitre ? 'VOST' : 'VF';
  }
}
