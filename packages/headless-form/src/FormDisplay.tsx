import { useState } from "react";
import { Form } from "./Form";
import { getByPath, updateByPath } from "./utils";

type FormDisplayProps = {
	form: Form<any, any>;
};
export function FormDisplay({ form }: FormDisplayProps) {
	const [values, setValues] = useState<any>(() => form.init().values);

	const rendered = form.render((path) => {
		return {
			value: getByPath(values, path),
			setValue: (value) => setValues(updateByPath(values, path, value)),
		};
	});

	return rendered;
}
