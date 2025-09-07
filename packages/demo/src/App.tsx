import z from "zod";
import { formMaker } from "./formMaker";
import { FormDisplay } from "headless-form";
import { RootLayout } from "./ui/RootLayout";

const schema = z.object({
	name: z.string(),
	age: z.number().positive(),

	additional: z.object({
		foo: z.string(),
		bar: z.string(),
	}),

	nested: z.object({
		value: z.number(),
		veryNested: z.object({
			value: z.number(),
		}),
	}),
});

const form = formMaker.makeForm(schema, {
	layout: RootLayout,
	label: "Форма",
	children: {
		name: {
			label: "Имя",
		},
		age: {
			label: "Возраст",
		},

		additional: {
			label: "Дополнительно",
			children: {
				foo: {
					label: "Foo",
				},
				bar: {
					label: "Bar",
				},
			},
		},

		nested: {
			label: "Вложено",
			layout: RootLayout,
			children: {
				value: {
					label: "Значение",
				},
				veryNested: {
					label: "Вложено x2",
					layout: RootLayout,
					children: {
						value: {
							label: "Значение",
						},
					},
				},
			},
		},
	},
});

export function App() {
	return (
		<div className="px-4 py-8">
			<FormDisplay form={form} />
		</div>
	);
}
