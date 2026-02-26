import { Runner, RaceResult, IndexData } from './types';

export function parseRunnersCsv(csv: string): Runner[] {
  const lines = csv.split('\n').filter(line => line.trim() !== '');
  return lines.map(line => {
    const [nom, prenom, club, num_dossard] = line.split(',').map(s => s.trim());
    return {
      id: `${nom.toLowerCase()}_${prenom.toLowerCase()}`,
      nom,
      prenom,
      club,
      num_dossard
    };
  });
}

export function parseResultsCsv(csv: string): RaceResult[] {
  const lines = csv.split('\n').filter(line => line.trim() !== '');
  return lines.map(line => {
    const [nom, prenom, temps, nom_de_course, date] = line.split(',').map(s => s.trim());
    return {
      id: `${nom.toLowerCase()}_${prenom.toLowerCase()}_${temps}_${nom_de_course}_${date}`,
      nom,
      prenom,
      temps,
      nom_de_course,
      date
    };
  });
}

export function parseIndicesCsv(csv: string): IndexData[] {
  const lines = csv.split('\n').filter(line => line.trim() !== '');
  return lines.map(line => {
    const [nom, prenom, indice, sexe] = line.split(',').map(s => s.trim());
    return {
      id: `${nom.toLowerCase()}_${prenom.toLowerCase()}`,
      nom,
      prenom,
      indice,
      sexe: (sexe?.toLowerCase() === 'f' ? 'f' : 'm') as 'm' | 'f'
    };
  });
}
