import { ZodType, type ZodObject } from "zod";
import type { ObjectField, PrimitiveField, Field, Config } from "./types";
import { getPrimitiveType } from "./helpers";
import { createElement, type JSX, type ReactNode } from "react";
import { generateKeyByPath, getByPath, getByPathZod, mutateByPath } from "./utils";

export class Form<TConfig extends Config, TSchema extends ZodObject> {
	private defs: any = {};
	private types: any = {};

	constructor(private config: TConfig, schema: TSchema, private root: ObjectField<TSchema, TConfig["converters"]>) {
		this.traverse(this.root, [], (field, path) => {
			if ("children" in field) return;

			const zodType = getByPathZod(schema, path);

			const primitive = getPrimitiveType(zodType);
			const converter = this.config.converters[primitive.type];

			mutateByPath(this.defs, path, converter(zodType));
			mutateByPath(this.types, path, primitive.type);
		});
	}

	init() {
		const errors: any = {};
		const values: any = {};

		this.traverse(this.root, [], (field, path) => {
			if ("children" in field) return;

			const def = getByPath(this.defs, path);
			mutateByPath(errors, path, "");
			mutateByPath(values, path, def.defaultValue);
		});

		return { errors, values };
	}

	private traverse(
		field: Field<TSchema, TConfig["converters"]>,
		path: string[],
		fn: (field: Field<TSchema, TConfig["converters"]>, path: string[]) => void
	) {
		if ("children" in field) {
			fn?.(field, path);

			for (const entry of Object.entries(field.children)) {
				const [key, child]: [string, ObjectField<TSchema, TConfig["converters"]> | PrimitiveField<ZodType, TConfig["converters"]>] = entry;
				this.traverse(child, [...path, key], fn);
			}
		} else fn?.(field, path);
	}

	render(getState: (path: string[]) => { value: any; setValue: (value: any) => void }) {
		return this._render(this.root, [], getState);
	}

	private _render(
		field: Field<TSchema, TConfig["converters"]>,
		path: string[],
		getState: (path: string[]) => { value: any; setValue: (value: any) => void }
	): ReactNode {
		if ("children" in field) {
			const children: ReactNode[] = [];

			for (const entry of Object.entries(field.children)) {
				const [key, child]: [string, Field<TSchema, TConfig["converters"]>] = entry;

				const rendered = this._render(child, [...path, key], getState);
				children.push(rendered);
			}

			const wrapper = field.layout ?? this.config.details.types["object"]?.defaultLayout!;
			return createElement(wrapper, { key: generateKeyByPath(path, "layout"), label: field.label }, children);
		} else {
			const type = getByPath(this.types, path);

			const component = field.component ?? this.config.details.types[type]?.defaultComponent!;
			const layout = field.layout ?? this.config.details.types[type]?.defaultLayout;

			let rendered: JSX.Element = createElement(component, {
				key: generateKeyByPath(path),
				label: field.label,
				def: getByPath(this.defs, path),
				...getState(path),
			});
			if (layout) rendered = createElement(layout, { key: generateKeyByPath(path, "layout"), label: field.label }, rendered);

			return rendered;
		}
	}
}
