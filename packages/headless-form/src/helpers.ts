import type { z, ZodDefault, ZodType } from "zod";

export function iterateType(zodType: ZodType, fn: (type: ZodType) => void) {
	fn(zodType);

	if ("innerType" in zodType.def) {
		const innerType = zodType.def.innerType as ZodType;
		return iterateType(innerType, fn);
	}
}

export function iterateTypeChecks(zodType: ZodType, fn: (checkInternals: z.core.$ZodCheckDef) => void) {
	if (!zodType.def.checks) return;
	for (const check of zodType.def.checks) fn(check._zod.def);
}

export function getPrimitiveType(zodType: ZodType) {
	let lastType: ZodType = zodType;
	iterateType(zodType, (zodType) => {
		lastType = zodType;
	});

	return lastType;
}

export function extractGeneralProperties<T>(zodType: ZodType) {
	const properties = {
		defaultValue: undefined as T,
		required: false,
	};

	iterateType(zodType, (zodType) => {
		if (zodType.type === "default") properties.defaultValue = (zodType as ZodDefault).def.defaultValue as T;
		else if (["nullable", "optional"].includes(zodType.type)) properties.required = false;
	});

	return properties;
}
