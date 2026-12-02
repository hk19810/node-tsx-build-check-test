import marked from "marked";

export function toHtml(text: string): string {
  return marked(text);
}
