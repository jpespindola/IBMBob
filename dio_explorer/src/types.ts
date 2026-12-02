export interface LiveAoVivo {
  titulo: string;
  data: string;
  horario: string;
  instrutor: string;
  plataforma: string;
}

export interface Promocao {
  desconto_percentual: number;
  validade: string;
  codigo: string;
  descricao: string;
}

export interface Trilha {
  id: string;
  nome: string;
  tecnologia: string;
  nivel: string;
  numero_de_modulos: number;
  xp_total: number;
  badges_disponiveis: string[];
  promocoes: Promocao;
  lives_ao_vivo: LiveAoVivo[];
}

export interface TrilhasData {
  trilhas: Trilha[];
  meta: {
    total_trilhas: number;
    atualizado_em: string;
    fonte: string;
    url: string;
  };
}
