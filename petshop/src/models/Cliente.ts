export class Cliente
{
  #nome: string;
  #idade: number;
  #endereco: string;
  #CPF: string;
  
  constructor(nome: string, idade: number, endereco: string, CPF: string)
  {
    this.#nome = nome;
    this.#idade = idade;
    this.#endereco = endereco;
    this.#CPF = CPF;
  }

  getNome(): string
  {
    return this.#nome;
  }
  getIdade(): number
  {
    return this.#idade;
  }
  getEndereco(): string
  {
    return this.#endereco;
  }
  getCPF(): string
  {
    return this.#CPF;
  }

  setEndereco(endereco: string)
  {
    this.#endereco=endereco;
  }
}