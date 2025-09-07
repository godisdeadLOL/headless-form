import type { ZodObject, ZodType } from "zod";

export function updateByPath(target: Record<string, any>, path: string[], value: any): object {
	const [key, ...other] = path;
	return { ...target, [key]: other.length === 0 ? value : updateByPath(target[key] ?? {}, other, value) };
}

export function mutateByPath(target: Record<string, any>, path: string[], value: any) {
	const [key, ...other] = path;

	if (other.length === 0) {
		target[key] = value;
		return;
	}

	if (!target[key]) target[key] = {};
	mutateByPath(target[key], other, value);
}

export function getByPath(target: Record<string, any>, path: string[]): any {
	const [key, ...other] = path;
	return other.length === 0 ? target[key] : getByPath(target[key], other);
}

export function getByPathZod(target: ZodObject, path: string[]): ZodType {
	if (path.length === 0) return target;

	const [key, ...other] = path;
	return other.length === 0 ? target.shape[key] : getByPathZod(target.shape[key], other);
}

export function generateKeyByPath(path: string[], additional?: string) {
	return (additional ? [...path, additional] : path).join("-");
}
