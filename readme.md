# headless-form

Генерация react форм по zod-схеме.

---

## Использование

Конфигурация

```ts
export const formMaker = new FormMaker(defaultConverters, {
	types: {
		object: {
			defaultLayout: InnerLayout,
		},

		string: {
			defaultComponent: TextInput,
			defaultLayout: InputLayout,
		},

		number: {
			defaultComponent: NumberInput,
			defaultLayout: InputLayout,
		},
	},
});
```

Объявление схемы

```ts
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
```

Добавление параметров к форме

```ts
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
```

react

```tsx
export function App() {
	return (
		<div className="px-4 py-8">
			<FormDisplay form={form} />
		</div>
	);
}
```

Результат

![](images/1.png)
