import z, { object } from "zod";
import { extractGeneralProperties, getPrimitiveType, iterateTypeChecks } from "./helpers";
import { TypeConverters } from "./types";

export const defaultConverters = {
	object: (zodType) => ({ required: true }), //? нужно чисто чтоб подсказки у formMaker были

	string: (zodType) => {
		const general = extractGeneralProperties<string>(zodType);
		general.defaultValue = general.defaultValue ?? "";

		return { ...general };
	},
	number: (zodType) => {
		const general = extractGeneralProperties<number>(zodType);
		general.defaultValue = general.defaultValue ?? 0;

		const extra: { min?: number; max?: number } = { min: undefined, max: undefined };

		const primitive = getPrimitiveType(zodType);
		iterateTypeChecks(primitive, (check) => {
			switch (check.check) {
				case "greater_than":
					extra.min = (check as z.core.$ZodCheckGreaterThanDef).value as number;
					break;

				case "less_than":
					extra.max = (check as z.core.$ZodCheckLessThanDef).value as number;
					break;
			}
		});

		return { ...general, ...extra };
	},
	boolean: (zodType) => {
		const general = extractGeneralProperties<boolean>(zodType);
		general.defaultValue = general.defaultValue ?? false;

		return { ...general };
	},
} satisfies TypeConverters;
