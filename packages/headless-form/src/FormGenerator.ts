import { type ZodObject } from "zod";
import type { TypeConverters, ObjectField, Config, ConfigDetails } from "./types";
import { Form } from "./Form";

export class FormMaker<TConverters extends TypeConverters, TDetails extends ConfigDetails<TConverters>> {
	private config: Config<TypeConverters>;

	constructor(converters: TConverters, details: TDetails) {
		this.config = { converters, details };
	}

	makeForm<TSchema extends ZodObject>(schema: TSchema, fields: ObjectField<TSchema, TConverters>) {
		return new Form(this.config, schema, fields);
	}
}
