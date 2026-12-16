import AsyncStorage from '@react-native-async-storage/async-storage';

import { chargerObjectifs, sauvegarder } from '../storage';

// Pour créer une version simulé . Ici AsyncStorage est remplacer par un module entier 
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    // fn() => fonction simulé 
    getItem: jest.fn(),
    setItem: jest.fn(),
  },
}));

describe('chargerObjectifs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('retourne une liste vide si aucune donnée n’est enregistrée', async () => {
    // simulé une reponse qui vaut null
    jest.mocked(AsyncStorage.getItem).mockResolvedValue(null);

    await expect(chargerObjectifs()).resolves.toEqual([]);
    expect(AsyncStorage.getItem).toHaveBeenCalledWith('@goalapp/objectives');
  });

  test('convertit la date enregistrée en objet Date', async () => {
    jest.mocked(AsyncStorage.getItem).mockResolvedValue(
      JSON.stringify([
        {
          id: 'goal-1',
          name: 'Mon objectif',
          dueDate: '2027-01-15T00:00:00.000Z',
          completed: false,
          subObjectives: [],
        },
      ])
    );

    const objectives = await chargerObjectifs();

    expect(objectives).toHaveLength(1);
    expect(objectives[0].dueDate).toBeInstanceOf(Date);
    expect(objectives[0].dueDate.toISOString()).toBe(
      '2027-01-15T00:00:00.000Z'
    );
  });

  test('fait remonter une erreur si le JSON enregistré est invalide', async () => {
    jest.mocked(AsyncStorage.getItem).mockResolvedValue('{ données invalides');

    await expect(chargerObjectifs()).rejects.toThrow();
  });

  test('fait remonter une erreur si le JSON ne contient pas une liste', async () => {
    jest.mocked(AsyncStorage.getItem).mockResolvedValue(
      JSON.stringify({ id: 'goal-1', name: 'Mon objectif' })
    );

    await expect(chargerObjectifs()).rejects.toThrow();
  });

  test('fait remonter une erreur si un objectif ne contient pas son identifiant', async () => {
    jest.mocked(AsyncStorage.getItem).mockResolvedValue(
      JSON.stringify([
        {
          name: 'Mon objectif',
          dueDate: '2027-01-15T00:00:00.000Z',
          completed: false,
          subObjectives: [],
        },
      ])
    );

    await expect(chargerObjectifs()).rejects.toThrow();
  });

  test('fait remonter une erreur si une date est invalide', async () => {
    jest.mocked(AsyncStorage.getItem).mockResolvedValue(
      JSON.stringify([
        {
          id: 'goal-1',
          name: 'Mon objectif',
          dueDate: 'pas-une-date',
          completed: false,
          subObjectives: [],
        },
      ])
    );

    await expect(chargerObjectifs()).rejects.toThrow();
  });
});

describe('sauvegarder', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('enregistre les objectifs au format JSON et retourne true', async () => {
    const objectives = [
      {
        id: 'goal-1',
        name: 'Mon objectif',
        dueDate: new Date('2027-01-15T00:00:00.000Z'),
        completed: false,
        subObjectives: [],
      },
    ];
    jest.mocked(AsyncStorage.setItem).mockResolvedValue(undefined);

    await expect(sauvegarder(objectives)).resolves.toBe(true);
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      '@goalapp/objectives',
      JSON.stringify(objectives)
    );
  });

  test('retourne false et signale une erreur si AsyncStorage échoue', async () => {
    const objectives = [
      {
        id: 'goal-1',
        name: 'Mon objectif',
        dueDate: new Date('2027-01-15T00:00:00.000Z'),
        completed: false,
        subObjectives: [],
      },
    ];
    const storageError = new Error('Échec AsyncStorage');
    const consoleError = jest
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    jest.mocked(AsyncStorage.setItem).mockRejectedValue(storageError);

    await expect(sauvegarder(objectives)).resolves.toBe(false);
    expect(consoleError).toHaveBeenCalledWith(
      'Impossible de sauvegarder les objectifs',
      storageError
    );
  });
});
