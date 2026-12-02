import debounce from "lodash/debounce";
import template from "lodash/template";

export const greet = template("Hello <%= name %>");
export const save = debounce((value: string) => console.log(value), 300);
