// Sujets d'un profil du parcours guidé, avec leurs fiches : partagé par le parcours de l'accueil
// et par les pages de rubrique (« Voir toute la rubrique »), pour qu'ils montrent la même chose.
import { getCollection } from 'astro:content';
import { PROFILS } from './parcours';

export interface ItemTheme { href: string; label: string; resume?: string; aConfirmer?: boolean }
export interface ThemeRempli { id: string; label: string; detail?: string; href?: string; items: ItemTheme[] }

export async function fichesTriees() {
  return (await getCollection('reponses')).sort((a, b) => a.data.ordre - b.data.ordre || a.data.titre.localeCompare(b.data.titre, 'fr'));
}

export async function themesDuProfil(idProfil: string): Promise<ThemeRempli[]> {
  const profil = PROFILS.find((p) => p.id === idProfil);
  if (!profil) throw new Error(`Profil inconnu : ${idProfil}`);
  const fiches = await fichesTriees();
  return profil.themes
    .map((t) => ({
      id: t.id,
      label: t.label,
      detail: t.detail,
      href: t.href,
      items: [
        ...(t.liens ?? []),
        ...fiches
          .filter((r) => r.data.parcours.includes(`${profil.id}/${t.id}`))
          .map((r) => ({ href: `/reponses/${r.id}/`, label: r.data.titre, resume: r.data.resume, aConfirmer: r.data.statut === 'a-confirmer' })),
      ],
    }))
    .filter((t) => t.href || t.items.length > 0);
}
