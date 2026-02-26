export interface Runner {
  id: string; // nom + prenom
  nom: string;
  prenom: string;
  club?: string;
  num_dossard: string;
}

export interface RaceResult {
  id: string; // nom + prenom + temps + nom_de_course + date
  nom: string;
  prenom: string;
  temps: string;
  nom_de_course: string;
  date: string;
}

export interface IndexData {
  id: string; // nom + prenom
  nom: string;
  prenom: string;
  indice: string;
  sexe: 'm' | 'f';
}

export interface AppState {
  runners: Runner[];
  results: RaceResult[];
  indices: IndexData[];
}
