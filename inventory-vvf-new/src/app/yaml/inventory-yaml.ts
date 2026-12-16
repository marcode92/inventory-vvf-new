export interface Model {
  id_modello?: string,
  nome_modello?: string,
  id_categoria?: string,
  id_sottocategoria?: string,
  caratteristiche?: string,
}

export interface Categoria {
  id?: string,
  nome_categoria: string
}

export interface Sottocategoria {
  id?: string,
  nome_sottocategoria: string
}

export interface Article {
  id_arrivo?: number,
  data_inv?: string,
  num_inv?: string,
  num_seriale?: string,
  stato?: string,

}

export interface ArrivalTableInfo {
  id_modello?: string,
  nome_modello?: string,
  id_categoria?: string,
  nome_categoria?: string,
  id_sottocategoria?: string,
  nome_sottocategoria?: string
}

export interface ArrivalSave {
  id_arrivo?: number,
  id_modello?: string,
  quantita?: string,
  fornitore?: string,
  data_creation?: string,
}

export interface ArticleDetails {
  id?: string,
  nome_modello?: string,
  nome_categoria?: string,
  nome_sottocategoria?: string,
  fornitore?: string,
  num_seriale?: string,
  num_inv?: string
}

export enum Stato {
  ASSEGNATO = 'Assegnato',
  DA_INVENTARIARE = 'Da inventariare',
  MAGAZZINO = 'Magazzino',
  FUORI_USO = 'Fuori uso'
}