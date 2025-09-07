import type { JSX, PropsWithChildren, ReactNode } from "react";
import type { z, ZodObject, ZodType } from "zod";

export type ConvertedType = { required: boolean; defaultValue?: any };
export type TypeConverter = (zodType: ZodType) => ConvertedType;
export type TypeConverters = Record<string, TypeConverter>;

export type LayoutProps = {
	label: string;
	error?: string;
} & PropsWithChildren;

export type ComponentProps<TConverter extends TypeConverter> = {
	def: ReturnType<TConverter>;

	value: ReturnType<TConverter>["defaultValue"];
	setValue: (value: ReturnType<TConverter>["defaultValue"]) => void;
} & LayoutProps;

export type Layout = (props: LayoutProps) => JSX.Element;
export type Component<TConverter extends TypeConverter = TypeConverter> = (props: ComponentProps<TConverter>) => JSX.Element;

export type ConfigDetails<TConverters extends TypeConverters> = {
	types: {
		[Key in keyof TConverters]?: {
			defaultComponent?: Component<TConverters[Key]>;
			defaultLayout?: Layout;
		};
	};
};

export type Config<TConverters extends TypeConverters = TypeConverters> = {
	converters: TConverters;
	details: ConfigDetails<TConverters>;
};

export type FieldData = {
	label: string;
};

type Unwrap<T> = T extends { unwrap: () => infer R } ? Unwrap<R> : T;

export type PrimitiveField<TType extends ZodType, TConverters extends TypeConverters> = {
	defaultValue?: z.infer<TType>;
	layout?: Layout;
	component?: Component<TConverters[Unwrap<TType>["type"]]>;
} & FieldData;

export type ObjectField<TObject extends ZodObject, TConverters extends TypeConverters> = {
	layout?: Layout;
	children: {
		[Key in keyof TObject["shape"]]?: TObject["shape"][Key] extends ZodObject
			? ObjectField<TObject["shape"][Key], TConverters>
			: PrimitiveField<TObject["shape"][Key], TConverters>;
	};
} & FieldData;

export type Field<TSchema extends ZodObject, TConverters extends TypeConverters> =
	| ObjectField<TSchema, TConverters>
	| PrimitiveField<ZodType, TConverters>;
