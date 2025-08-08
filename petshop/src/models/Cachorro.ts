import { Animal } from './Animal';
import { Cliente } from './Cliente';

export class Cachorro extends Animal
{
    #raca: string;
    #porte: string;
  
  constructor(nome: string, idade: number, peso: number, tutor: Cliente, raca: string, porte: string)
  {
    super(nome, idade, peso, tutor);
    this.#raca = raca;
    this.#porte = porte;
  }

  getRaca(): string
  {
    return this.#raca;
  }
  getPorte(): string
  {
    return this.#porte;
  }
  
    recomendarBanho(): string
  {
    return 'Recomendamos agendar o banho do seu pet a cada 2 semanas!';
  }
}