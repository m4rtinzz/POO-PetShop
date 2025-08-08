import { Animal } from './Animal';
import { Cliente } from './Cliente';

export class Peixe extends Animal
{
    #tipoAgua: string;
    #tamanhoAquario: number;
  
  constructor(nome: string, idade: number, peso: number, tutor: Cliente, tipoAgua: string, tamanhoAquario: number)
  {
    super(nome, idade, peso, tutor);
    this.#tipoAgua = tipoAgua;
    this.#tamanhoAquario = tamanhoAquario;
  }

  getTipoAgua(): string
  {
    return this.#tipoAgua;
  }
  getTamanhoAquario(): number
  {
    return this.#tamanhoAquario;
  }
  
    recomendarLimpezaAquario(): string
  {
    return 'Recomendamos realizar uma limpeza leve no aquário do seu pet a cada semana e uma limpeza completa a cada 15 ou 30 dias!';
  }

    setTamanhoAquario(novo:number)
  {
     this.#tamanhoAquario=novo;
  }
}