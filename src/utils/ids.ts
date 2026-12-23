export function creerIdUnique<T extends { id: string }>(elements: T[]): string {
	let id: string;
	do {
		id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
	} while (elements.some((element) => element.id === id));

	return id;
}