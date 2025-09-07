import type { defaultConverters } from "headless-form";
import { Input } from "./Input";

type NumberInputProps = {
	value: number;
	setValue: (value: number) => void;
	def: ReturnType<(typeof defaultConverters)["number"]>;
};

export function NumberInput({ def, value, setValue }: NumberInputProps) {
	return (
		<Input
			type="number"
			min={def.min}
			max={def.max}
			value={value}
			onChange={(e) => {
				if (!isNaN(e.target.valueAsNumber)) setValue(e.target.valueAsNumber);
			}}
		/>
	);
}
