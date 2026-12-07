import { replaceObjectiveDetails, toggleSubObjective } from "../objectives";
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
})