import { Objective, SubObjective } from "@/types/goal";
// FONCTION LOGIQUE POUR LA CASE A COCHER 
export function toggleSubObjective(
    subObjectives:SubObjective[],
    subObjectiveId:string
): SubObjective[] | null{

    // verifie que les sous objective existe sinon retourn null
    const exists = subObjectives.some((item) => item.id === subObjectiveId);
    if(!exists) return null;
    // créer nouvelle liste sans modifier la liste actuelle et inverse l'etat de la case à cocher
    return subObjectives.map((item)=>
        item.id === subObjectiveId
        ? {...item,completed: !item.completed}
        : item
    )
}

// FONCTION POUR LA LOGQUE DE LA MODIFICATION D'UN SOUS OBJECTIFS
export function replaceObjectiveDetails(
    objectives:Objective[],
    objectiveId:string,
    name:string,
    dueDate:Date
) : Objective[] | null{
    const objectiveExists = objectives.some(
      (objective) => objective.id === objectiveId
    );
    if (!objectiveExists) return null;
    return objectives.map((objective) =>
      objective.id === objectiveId
        ? { ...objective, name, dueDate }
        : objective
    );

}

// sert a renomer un sous objectifs dans la liste des objectifs
export function replaceSubObjectiveName(
    objectives:Objective[],
    objectiveId:string,
    subObjectiveId:string,
    newName:string
): Objective[] | null{
    const parent = objectives.find((objective) =>objective.id ===objectiveId)
    if (!parent) return null;
    
    const subObjectives = parent.subObjectives ?? [];
    if (!subObjectives.some((item) => item.id === subObjectiveId)) {
        return null;
    }

    return objectives.map((objective)=>
        objective.id === objectiveId
        ?{
            ...objective,
            subObjectives:subObjectives.map((item)=>
            item.id === subObjectiveId ? { ...item, name: newName } : item
            )
        }
        :objective
    )
}