import type { Objective, SubObjective } from "@/types/goal";
// FONCTION LOGIQUE POUR LA CASE A COCHER
export function toggleSubObjective(
    objectives: Objective[],
    objectiveId: string,
    subObjectiveId:string
): Objective[] | null {
    const parentObjective = objectives.find(
        (objective) => objective.id === objectiveId
    );
    if (!parentObjective) return null;

    const subObjectives = parentObjective.subObjectives ?? [];
    if (!subObjectives.some((item) => item.id === subObjectiveId)) return null;

    return objectives.map((objective) =>
        objective.id === objectiveId
            ? {
                  ...objective,
                  subObjectives: subObjectives.map((item) =>
                      item.id === subObjectiveId
                          ? { ...item, completed: !item.completed }
                          : item
                  ),
              }
            : objective
    );
}
// FONCTION POUR AJOUTER UN SOUS OBJECTIFS
export function appendSubObjective(
    objectives: Objective[],
    objectiveId: string,
    subObjective: SubObjective
): Objective[] | null {
    const parentExists = objectives.some(
        (objective) => objective.id === objectiveId
    );
    if (!parentExists) return null;

    return objectives.map((objective) =>
        objective.id === objectiveId
            ? {
                  ...objective,
                  subObjectives: [...(objective.subObjectives ?? []), subObjective],
              }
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

// FONCTION POUR SUPPRIMER UN SOUS OBJECTIF
export function removeSubObjective(
    objectives:Objective[],
    objectiveId:string,
    subObjectiveId:string
): Objective[] | null{
    // Cherche le parent 
    const parentObjective = objectives.find((item) => item.id === objectiveId);
    if (!parentObjective) return null;
    // verifie qu'il existe bien un sous objectifs
    const subObjectiveExists = (parentObjective.subObjectives ?? []).some(
      (item) => item.id === subObjectiveId
    );
    if (!subObjectiveExists) return null;
    // retourne les objectives 
    return objectives.map((objective) =>
      objective.id === objectiveId
        ? {
            ...objective,
            subObjectives: (objective.subObjectives ?? []).filter(
              (subObjective) => subObjective.id !== subObjectiveId
            ),
          }
        : objective
    );
}

