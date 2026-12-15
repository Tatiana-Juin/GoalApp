import {
    appendObjective,
    removeObjective,
    replaceObjectiveDetails,
} from "../objectives";
import {
    appendSubObjective,
    removeSubObjective,
    replaceSubObjectiveName,
    toggleSubObjective,
} from "../sub-objectives";
describe("toggleSubObjective",()=>{

    const subObjectives = [
        {id:"a", name:"premier",completed:false},
        {id:"b", name:"deuxieme",completed:true},
    ];

    test("inverse la case du sous-objectif ciblé",()=>{
        const result = toggleSubObjective(subObjectives,"a");
        expect(result?.[0].completed).toBe(true);
        expect(result?.[1].completed).toBe(true);
    });

    test("retourne null si l'objective est introuvable",()=>{
        expect(toggleSubObjective(subObjectives,"introuvable")).toBeNull();
    });

    test("Ne modifie pas la liste orginale",()=>{
        toggleSubObjective(subObjectives,'a');

        expect(subObjectives[0].completed).toBe(false)
    })
})

// TEST POUR LES MODIFICATION D'UN OBJECTIFS 
describe("replaceObjectiveDetails",()=>{
    test("modifier le nom et la date de l'objetifs",()=>{
        const objectives = [
            {
                id:"goal1",
                name:"Ancien nom",
                dueDate:  new Date('2026-12-01'),
                completed:false,
                subObjectives:[]
            }
        ];
        const newDueDate = new Date("2027-01-15");
        const result = replaceObjectiveDetails(objectives,"goal1","Nouveau nom",newDueDate);

        expect(result?.[0].name).toBe("Nouveau nom")
        expect(result?.[0].dueDate).toEqual(newDueDate)
    });

    test("Changer 1 objectifs et pas le deuxieme ",()=>{
        const objectives=[
            {id:"1",name:"nom1",dueDate:  new Date('2026-12-01'),completed:false,subObjectives:[]},
            {id:"2",name:"nom2",dueDate:  new Date('2026-12-15'),completed:false,subObjectives:[]}
        ];
        const newName="nouveau nom 1";
         const newDueDate = new Date('2027-01-15');
        const result = replaceObjectiveDetails(objectives,"2",newName,newDueDate);
        expect(result?.[1].name).toBe(newName);
        expect(result?.[1].dueDate).toEqual(newDueDate);
    });

    test("retourne null si l'objectifs existe pas" , ()=>{
        const objectives = [
            {
                id:"goal1",
                name:"Ancien nom",
                dueDate:  new Date('2026-12-01'),
                completed:false,
                subObjectives:[]
            }
        ];
         const result = replaceObjectiveDetails(
            objectives,
            'inexistant',
            'Nouveau nom',
            new Date('2027-01-15')
        );
        expect(result).toBeNull()
    })

    describe('removeObjective', () => {
        test('supprime uniquement l’objectif ciblé', () => {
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

        describe('appendObjective', () => {
            test('ajoute le nouvel objectif sans modifier la liste d’origine', () => {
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

        test("retourne null si l'objectif est introuvable", () => {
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
})

describe('replaceSubObjectiveName',()=>{
       const objectives = [
            {id:"1",name:"nom1",dueDate:  new Date('2026-12-01'),completed:false,subObjectives:[
                {id:"1",name:"sous objective1",completed:false},
                {id:"2",name:"sous objective 2",completed:true}
            ]},
        ]
    test("Changer le nom d'un sous objective et pas les autres information , ni les autre sous objective",()=>{
        
        const result = replaceSubObjectiveName(
            objectives,'1','1','nouveau nom'
        );
         expect(result?.[0].subObjectives?.[0].name).toBe('nouveau nom');
        expect(result?.[0].subObjectives?.[0].completed).toBe(false);
        expect(result?.[0].subObjectives?.[1]).toEqual(
            objectives[0].subObjectives[1]
        );
        expect(result?.[0].name).toBe(objectives[0].name);
        expect(result?.[0].dueDate).toEqual(objectives[0].dueDate);
    })
})

describe('removeSubObjective', () => {
    test('supprime uniquement le sous-objectif ciblé', () => {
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
    test('ajoute le sous-objectif au parent ciblé', () => {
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