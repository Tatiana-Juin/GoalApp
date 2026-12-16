import type { Objective } from "@/types/goal";
// FONCTION POUR LA LOGIQUE DE L'AJOUT D'UN OBJECTIFS
 export function appendObjective(
    objectives: Objective[],
    objective: Objective
): Objective[] {
    return [...objectives, objective];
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
// SUPPRESSION D'UN OBJECTIFS
export function removeObjective(
    objectives: Objective[],
    objectiveId: string
): Objective[] | null {
    const objectiveExists = objectives.some(
        (objective) => objective.id === objectiveId
    );
    if (!objectiveExists) return null;

    return objectives.filter((objective) => objective.id !== objectiveId);
}



