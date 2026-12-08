// Birth year -> team, hours and fee (data from hcmouscron.be/infos, season 2026-2027)
export type TeamMatch = { teams: string[]; text: string; fee: number };

export function teamFor(y: number): TeamMatch | null {
  if (!Number.isInteger(y) || y < 1930 || y > 2022) return null;
  const fee = y >= 2015 ? 100 : y >= 2009 ? 165 : 220;
  if (y >= 2015) return { teams: ['mini'], text: 'Mini-handball, le samedi de 10:30 à 12:00', fee };
  if (y >= 2013) return { teams: [], text: "Pas encore d'horaire publié pour cette année : appelez le secrétariat", fee };
  if (y >= 2011) return { teams: ['u16'], text: 'U16, le lundi et le vendredi', fee };
  if (y >= 2008) return { teams: ['u18'], text: 'U18, le lundi et le vendredi', fee };
  return { teams: ['seniors', 'loisir'], text: 'Seniors le mercredi et le vendredi, ou Loisir le vendredi soir (100 €)', fee };
}
