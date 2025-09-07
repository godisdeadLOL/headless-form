import { defaultConverters, FormMaker } from "headless-form";
import { TextInput } from "./ui/TextInput";
import { InputLayout } from "./ui/InputLayout";
import { NumberInput } from "./ui/NumberInput";
import { InnerLayout } from "./ui/InnerLayout";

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
