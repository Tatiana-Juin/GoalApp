import {
  appendObjective,
  removeObjective,
  replaceObjectiveDetails,
} from '../objectives';

describe('replaceObjectiveDetails', () => {
  test("modifie le nom et la date de l'objectif ciblé", () => {
    const objectives = [
      {
        id: 'goal1',
        name: 'Ancien nom',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
    ];
    const newDueDate = new Date('2027-01-15');

    const result = replaceObjectiveDetails(
      objectives,
      'goal1',
      'Nouveau nom',
      newDueDate
    );

    expect(result?.[0].name).toBe('Nouveau nom');
    expect(result?.[0].dueDate).toEqual(newDueDate);
  });

  test("modifie l'objectif ciblé sans modifier l'autre", () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif 1',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
      {
        id: '2',
        name: 'objectif 2',
        dueDate: new Date('2026-12-15'),
        completed: false,
        subObjectives: [],
      },
    ];
    const newName = 'objectif 2 modifié';
    const newDueDate = new Date('2027-01-15');

    const result = replaceObjectiveDetails(objectives, '2', newName, newDueDate);

    expect(result?.[0]).toEqual(objectives[0]);
    expect(result?.[1].name).toBe(newName);
    expect(result?.[1].dueDate).toEqual(newDueDate);
  });

  test("retourne null si l'objectif n'existe pas", () => {
    const objectives = [
      {
        id: 'goal1',
        name: 'Ancien nom',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
    ];

    const result = replaceObjectiveDetails(
      objectives,
      'inexistant',
      'Nouveau nom',
      new Date('2027-01-15')
    );

    expect(result).toBeNull();
  });
});

describe('removeObjective', () => {
  test("supprime uniquement l'objectif ciblé sans modifier la liste d'origine", () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif à supprimer',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
      {
        id: '2',
        name: 'objectif à conserver',
        dueDate: new Date('2026-12-15'),
        completed: false,
        subObjectives: [],
      },
    ];

    const result = removeObjective(objectives, '1');

    expect(result).toEqual([objectives[1]]);
    expect(objectives).toHaveLength(2);
  });

  test("retourne null si l'objectif n'existe pas", () => {
    const objectives = [
      {
        id: '1',
        name: 'objectif',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
    ];

    expect(removeObjective(objectives, 'inexistant')).toBeNull();
  });
});

describe('appendObjective', () => {
  test("ajoute l'objectif sans modifier la liste d'origine", () => {
    const objectives = [
      {
        id: 'existing',
        name: 'objectif existant',
        dueDate: new Date('2026-12-01'),
        completed: false,
        subObjectives: [],
      },
    ];
    const newObjective = {
      id: 'new',
      name: 'nouvel objectif',
      dueDate: new Date('2027-01-15'),
      completed: false,
      subObjectives: [],
    };

    const result = appendObjective(objectives, newObjective);

    expect(result).toEqual([...objectives, newObjective]);
    expect(objectives).toHaveLength(1);
  });
});
