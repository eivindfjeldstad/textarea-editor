export interface Marker<Args extends unknown[] = unknown[]> {
  value: string | ((text: string, line: number, ...args: Args) => string);
  pattern: string;
  antipattern?: string;
}

export interface Format<Args extends unknown[] = unknown[]> {
  prefix?: string | Marker<Args>;
  suffix?: string | Marker<Args>;
  multiline?: boolean;
  block?: boolean;
}

export type FormatName =
  | 'bold' | 'italic' | 'strikethrough' | 'link' | 'image'
  | 'header1' | 'header2' | 'header3' | 'header4' | 'header5' | 'header6'
  | 'code' | 'orderedList' | 'unorderedList' | 'taskList' | 'blockquote';

export const Formats: Record<FormatName, Format>;

export default class TextareaEditor {
  constructor(el: HTMLTextAreaElement);
  el: HTMLTextAreaElement;
  range(range?: null): [number, number];
  range(range: readonly [number, number]): this;
  insert(text: string): this;
  focus(): this;
  toggle<Args extends unknown[]>(format: FormatName | Format<Args>, ...args: Args): this;
  format<Args extends unknown[]>(format: FormatName | Format<Args>, ...args: Args): this;
  unformat<Args extends unknown[]>(format: FormatName | Format<Args>): this;
  hasFormat<Args extends unknown[]>(format: FormatName | Format<Args>): boolean;
}
