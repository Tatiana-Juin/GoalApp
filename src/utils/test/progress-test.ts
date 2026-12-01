import { getProgress, isObjectiveCompleted } from '../progress';

describe('règle de progression',()=>{

    test('aucun sous objectifs donne 0 %',()=>{
        expect(getProgress([])).toBe(0)
    });

    test('Un sous objectifs terminée sur trois donnee 33%',()=>{
        expect(getProgress([
            { id: '1', name: 'A', completed: true },
      { id: '2', name: 'B', completed: false },
      { id: '3', name: 'C', completed: false },
        ])).toBe(33)
    });

    test('Tous les sous objectifs terminés donne 100%',() =>{
        expect(getProgress([
            { id: '1', name: 'A', completed: true },
      { id: '2', name: 'B', completed: true },
        ])).toBe(100)
    });
    test("sans sous bjectifs, l'objectifs rest actif",()=>{
        expect(isObjectiveCompleted({
            id:"1",
            name: 'Objectif',
            dueDate: new Date(),
            completed: false,
            subObjectives: [],
        })).toBe(false)
    } )
})

test("Tous les sous-objectifs terminés completent l'objectifs",()=>{
    expect(isObjectiveCompleted({
        id: '1',
      name: 'Objectif',
      dueDate: new Date(),
      completed: false,
      subObjectives: [
        { id: '1', name: 'A', completed: true },
        { id: '2', name: 'B', completed: true },
      ],
    })).toBe(true)
})