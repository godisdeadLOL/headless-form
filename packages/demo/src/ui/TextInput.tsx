import type { defaultConverters } from "headless-form";
import { Input } from "./Input";

type TextInputProps = {
	value: string;
	setValue: (value: string) => void;
	def: ReturnType<(typeof defaultConverters)["string"]>;
};

export function TextInput({ value, setValue }: TextInputProps) {
	return <Input value={value} onChange={(e) => setValue(e.target.value)} />;
}
