export type StringKeyOf<TObject extends object> = Extract<keyof TObject, string>
