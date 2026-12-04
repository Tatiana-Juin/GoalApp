import { SubObjective } from "@/types/goal";
export function toggleSubObjective(
    subObjectives:SubObjective[],
    subObjectiveId:string
): SubObjective[] | null{

    // logique pour cocher / decocher
    const exists = subObjectives.some((item) => item.id === subObjectiveId);
    if(!exists) return null;

    return subObjectives.map((item)=>
        item.id === subObjectiveId
        ? {...item,completed: !item.completed}
        : item
    )
}