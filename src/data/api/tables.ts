// Small builders for the tables of the API reference.
import type { TableDoc } from './types';

/**
 * The table of a stored record: one row per field, as [name, type, note].
 * The fields that every record has (createdAt, version and so on) are
 * described once, on /api/requests/, so they are not repeated here.
 */
export function record(anchor: string, title: string, fields: Array<[name: string, type: string, note: string]>, text?: string[]): TableDoc {
  return {
    anchor,
    title,
    text: text ?? ['The record also has the fields that all records share, such as `createdAt` and `version`.'],
    columns: ['Field', 'Type', 'What it holds'],
    rows: fields.map(([name, type, note]) => [`\`${name}\``, type, note]),
  };
}
