import { Animal } from './Animal';
import { Cliente } from './Cliente';

export class Gato extends Animal
{
    #raca: string;
    #pelagem: string;
  
  constructor(nome: string, idade: number, peso: number, tutor: Cliente, raca: string, pelagem: string)
  {
    super(nome, idade, peso, tutor);
    this.#raca = raca;
    this.#pelagem = pelagem;
  }

  getRaca(): string
  {
    return this.#raca;
  }
  getPelagem(): string
  {
    return this.#pelagem;
  }
  
    recomendarTosa(): string
  {
    return 'Recomendamos agendar a tosa do seu pet a cada mês!';
  }
}