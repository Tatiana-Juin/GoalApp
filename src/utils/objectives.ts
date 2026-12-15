import { Objective } from "@/types/goal";
 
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

