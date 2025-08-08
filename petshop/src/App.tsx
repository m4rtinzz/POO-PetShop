import React, { useState } from 'react';
import './App.css'
import { Animal } from './models/Animal';
import { Gato } from './models/Gato';
import { Peixe } from './models/Peixe';
import { Cachorro } from './models/Cachorro';
import { Cliente } from './models/Cliente';

function App()
{
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [animais, setAnimais] = useState<Animal[]>([]);
  const [showClienteModal, setShowClienteModal] = useState(false);
  const [showAnimalModal, setShowAnimalModal] = useState(false);

  // Form states
  const [clienteNome, setClienteNome] = useState('');
  const [clienteIdade, setClienteIdade] = useState('');
  const [clienteEndereco, setClienteEndereco] = useState('');
  const [clienteCPF, setClienteCPF] = useState('');

  const [animalNome, setAnimalNome] = useState('');
  const [animalIdade, setAnimalIdade] = useState('');
  const [animalPeso, setAnimalPeso] = useState('');
  const [animalTipo, setAnimalTipo] = useState('Gato');
  const [animalTutorCPF, setAnimalTutorCPF] = useState('');

  // Handlers
  const handleAddCliente = (e: React.FormEvent) =>
  {
    e.preventDefault();
    const novoCliente = new Cliente
    (
      clienteNome,
      Number(clienteIdade),
      clienteEndereco,
      clienteCPF
    );
    setClientes([...clientes, novoCliente]);
    setClienteNome('');
    setClienteIdade('');
    setClienteEndereco('');
    setClienteCPF('');
    setShowClienteModal(false);
  };

  const handleAddAnimal = (e: React.FormEvent) => {
    e.preventDefault();
    const tutor = clientes.find(c => c.getNome() === animalTutorCPF);
    if (!tutor) {
      alert('Tutor não encontrado!');
      return;
    }
    let novoAnimal: Animal;
    switch (animalTipo) {
      case 'Gato':
        novoAnimal = new Gato(animalNome, Number(animalIdade), Number(animalPeso), tutor, 'Persa', 'Longa');
        break;
      case 'Cachorro':
        novoAnimal = new Cachorro(animalNome, Number(animalIdade), Number(animalPeso), tutor, 'Labrador', 'Grande');
        break;
      case 'Peixe':
        novoAnimal = new Peixe(animalNome, Number(animalIdade), Number(animalPeso), tutor, 'Água Doce', 100);
        break;
      default:
        novoAnimal = new Animal(animalNome, Number(animalIdade), Number(animalPeso), tutor);
    }
    setAnimais([...animais, novoAnimal]);
    setAnimalNome('');
    setAnimalIdade('');
    setAnimalPeso('');
    setAnimalTipo('Gato');
    setAnimalTutorCPF('');
    setShowAnimalModal(false);
  };

  return (
    <div className="App">
      <h1>Pet Shop</h1>
      <div>
        <button onClick={() => setShowClienteModal(true)}>Cadastrar Cliente</button>
        <button onClick={() => setShowAnimalModal(true)}>Cadastrar Animal</button>
      </div>

      {/* Modal Cliente */}
      {showClienteModal && (
        <div className="modal">
          <form onSubmit={handleAddCliente} className="modal-content">
            <h2>Cadastrar Cliente</h2>
            <input
              type="text"
              placeholder="Nome"
              value={clienteNome}
              onChange={e => setClienteNome(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Idade"
              value={clienteIdade}
              onChange={e => setClienteIdade(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Endereço"
              value={clienteEndereco}
              onChange={e => setClienteEndereco(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="CPF"
              value={clienteCPF}
              onChange={e => setClienteCPF(e.target.value)}
              required
            />
            <button type="submit">Salvar</button>
            <button type="button" onClick={() => setShowClienteModal(false)}>Cancelar</button>
          </form>
        </div>
      )}

      {/* Modal Animal */}
      {showAnimalModal && (
        <div className="modal">
          <form onSubmit={handleAddAnimal} className="modal-content">
            <h2>Cadastrar Animal</h2>
            <input
              type="text"
              placeholder="Nome"
              value={animalNome}
              onChange={e => setAnimalNome(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Idade"
              value={animalIdade}
              onChange={e => setAnimalIdade(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Peso"
              value={animalPeso}
              onChange={e => setAnimalPeso(e.target.value)}
              required
            />
            <select
              value={animalTipo}
              onChange={e => setAnimalTipo(e.target.value)}
            >
              <option value="Gato">Gato</option>
              <option value="Cachorro">Cachorro</option>
              <option value="Peixe">Peixe</option>
            </select>
            <select
              value={animalTutorCPF}
              onChange={e => setAnimalTutorCPF(e.target.value)}
              required
            >
              <option value="">Selecione o Tutor</option>
              {clientes.map(cliente => (
                <option key={cliente.getNome()} value={cliente.getNome()}>
                  {cliente.getNome()}
                </option>
              ))}
            </select>
            <button type="submit">Salvar</button>
            <button type="button" onClick={() => setShowAnimalModal(false)}>Cancelar</button>
          </form>
        </div>
      )}

      <h2>Lista de Animais</h2>
      <ul>
        {animais.map((animal, idx) => (
          <li key={idx}>
            {animal.getNome()} ({animal.constructor.name}) - Idade: {animal.getIdade()} - Peso: {animal.getPeso()}kg - Tutor: {animal.getTutor().getNome()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App