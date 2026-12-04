import { toggleSubObjective } from "../objectives";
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