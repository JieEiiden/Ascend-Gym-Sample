import { en, type Dict } from './en';
import { id } from './id';
import { routes, type Lang, type Page } from '../data/site';

export const dict: Record<Lang, Dict> = { id, en };
export const url = (lang: Lang, page: Page): string => routes[page][lang];
export const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
export type { Dict };
