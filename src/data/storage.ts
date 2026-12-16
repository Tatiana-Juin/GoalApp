import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Objective } from '@/types/goal';

const OBJECTIVES_KEY = '@goalapp/objectives';

/*-------------- CELA VERIFIE QUE LE JSON ENREGISTRER A LA FORME ATTENDU ET QUE LE RESTE DU CODE TRAITE COMME DES OBJECTIFS  ----------------------    */
// decris la forme stocker
type StoredObjective = Omit<Objective, 'dueDate'> & { dueDate: string };
// verifie qu'une valeur est un objet et non null ou que c'est un tableau 
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
// VERIFIE quUN SOUS OBJECTIFS POSSEDE UN ID, NAME,ET UN COMPLETED
function isSubObjective(value: unknown): boolean {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.name === 'string' &&
		typeof value.completed === 'boolean'
	);
}
// vérifie les champs requis de l’objectif, que la date peut être interprétée et que les sous-objectifs — s’ils sont présents — sont valides.
function isStoredObjective(value: unknown): value is StoredObjective {
	if (
		!isRecord(value) ||
		typeof value.id !== 'string' ||
		typeof value.name !== 'string' ||
		typeof value.dueDate !== 'string' ||
		Number.isNaN(new Date(value.dueDate).getTime()) ||
		typeof value.completed !== 'boolean'
	) {
		return false;
	}

	return (
		value.subObjectives === undefined ||
		(Array.isArray(value.subObjectives) && value.subObjectives.every(isSubObjective))
	);
}

/*------------- FONCTION DE NON VERIFICATION--------------------------------  */
// FONCTION POUR CREER UN ID UNIQUE POUR LES OBJECTIFS ET SOUS OBJCTIFS
export function creerIdUnique<T extends { id: string }>(elements: T[]): string {
	let id: string;
	do {
		id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
	} while (elements.some((element) => element.id === id));

	return id;
}

// FONCTION POUR CHARGER LES DONNER 
export async function chargerObjectifs(): Promise<Objective[]> {
	const donnees = await AsyncStorage.getItem(OBJECTIVES_KEY);
	if (!donnees) return [];

	const parsedData: unknown = JSON.parse(donnees);
	if (!Array.isArray(parsedData) || !parsedData.every(isStoredObjective)) {
		throw new Error('Les données enregistrées des objectifs sont invalides.');
	}

	const objectifs = parsedData;
	return objectifs.map((objectif) => ({
		...objectif,
		dueDate: new Date(objectif.dueDate),
	}));
}
// FONCTION POUR AJOUTER DES OBJECTIFS 
export async function sauvegarder(objectifs: Objective[]): Promise<boolean> {
	try {
 		const donnees = JSON.stringify(objectifs);
		await AsyncStorage.setItem(OBJECTIVES_KEY, donnees);
		return true;
	} catch (error) {
		console.error('Impossible de sauvegarder les objectifs', error);
		return false;
	}
}

