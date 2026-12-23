import {
  appendSubObjective,
  removeSubObjective,
  replaceSubObjectiveName,
  toggleSubObjective,
} from '../sub-objectives';

describe('toggleSubObjective', () => {
  const objectives = [
    {
      id: 'goal-1',
      name: 'objectif',
      dueDate: new Date('2026-12-01'),
      completed: false,
      subObjectives: [
        { id: 'a', name: 'premier', completed: false },
        { id: 'b', name: 'deuxième', completed: true },
      ],
    },
  ];

  test('inverse la case du sous-objectif ciblé', () => {
    const result = toggleSubObjective(objectives, 'goal-1', 'a');

    expect(result?.[0].subObjectives?.[0].completed).toBe(true);
    expect(result?.[0].subObjectives?.[1].completed).toBe(true);
  });

  test("retourne null si l'objectif parent n'existe pas", () => {
    expect(toggleSubObjective(objectives, 'inexistant', 'a')).toBeNull();
  });

  test("retourne null si le sous-objectif n'existe pas dans le parent", () => {
    expect(toggleSubObjective(objectives, 'goal-1', 'inexistant')).toBeNull();
  });

  test("ne modifie pas la liste d'origine ni les autres objectifs", () => {
    const objectivesWithSibling = [
      ...objectives,
      {
        id: 'goal-2',
        name: 'autre objectif',
        dueDate: new Date('2026-12-15'),
        completed: false,
        subObjectives: [],
      },
    ];

    const result = toggleSubObjective(objectivesWithSibling, 'goal-1', 'a');

    expect(objectives[0].subObjectives?.[0].completed).toBe(false);
    expect(result?.[1]).toEqual(objectivesWithSibling[1]);
  });
});

describe('replaceSubObjectiveName', () => {
  test('renomme le sous-objectif ciblé sans changer les autres données', () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [
          { id: '1', name: 'sous-objectif 1', completed: false },
          { id: '2', name: 'sous-objectif 2', completed: true },
        ],
      },
    ];

    const result = replaceSubObjectiveName(
      objectives,
      '1',
      '1',
      'nouveau nom'
    );

    expect(result?.[0].subObjectives?.[0].name).toBe('nouveau nom');
    expect(result?.[0].subObjectives?.[0].completed).toBe(false);
    expect(result?.[0].subObjectives?.[1]).toEqual(
      objectives[0].subObjectives[1]
    );
    expect(result?.[0].name).toBe(objectives[0].name);
    expect(result?.[0].dueDate).toEqual(objectives[0].dueDate);
  });
});

describe('removeSubObjective', () => {
  test('supprime uniquement le sous-objectif ciblé sans modifier la source', () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [
          { id: '1', name: 'premier', completed: false },
          { id: '2', name: 'deuxième', completed: true },
        ],
      },
    ];

    const result = removeSubObjective(objectives, '1', '1');

    expect(result?.[0].subObjectives).toEqual([
      { id: '2', name: 'deuxième', completed: true },
    ]);
    expect(objectives[0].subObjectives).toHaveLength(2);
  });

  test('retourne null si le sous-objectif est introuvable', () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
    ];

    expect(removeSubObjective(objectives, '1', 'inexistant')).toBeNull();
  });

  test("retourne null si l'objectif parent est introuvable", () => {
    expect(removeSubObjective([], 'inexistant', '1')).toBeNull();
  });
});

describe('appendSubObjective', () => {
  test('ajoute le sous-objectif au parent ciblé sans modifier la source', () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [
          { id: 'existing', name: 'déjà là', completed: false },
        ],
      },
      {
        id: '2',
        name: 'autre objectif',
        dueDate: new Date('2026-12-15'),
        completed: false,
        subObjectives: [],
      },
    ];
    const newSubObjective = {
      id: 'new',
      name: 'nouveau sous-objectif',
      completed: false,
    };

    const result = appendSubObjective(objectives, '1', newSubObjective);

    expect(result?.[0].subObjectives).toEqual([
      ...objectives[0].subObjectives,
      newSubObjective,
    ]);
    expect(result?.[1]).toEqual(objectives[1]);
    expect(objectives[0].subObjectives).toHaveLength(1);
  });

  test("retourne null si l'objectif parent est introuvable", () => {
    const newSubObjective = {
      id: 'new',
      name: 'nouveau sous-objectif',
      completed: false,
    };

    expect(appendSubObjective([], 'inexistant', newSubObjective)).toBeNull();
  });
});
