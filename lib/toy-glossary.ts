import data from "./toy-glossary.json";
export const glossaryCategories = { toys: "장난감", slime: "슬라임 종류", sound: "소리 표현", feel: "촉감·움직임", materials: "재료·구조", play: "놀이 방법", care: "상태·관리", community: "구매·커뮤니티", keyboard: "키캡·스위치" } as const;
export type GlossaryCategory = keyof typeof glossaryCategories;
export type GlossaryEntry = Omit<(typeof data.entries)[number], "category"> & { category: GlossaryCategory };
export const glossaryEntries = (data.entries as GlossaryEntry[]).toSorted((a,b) => a.term.localeCompare(b.term, "ko"));
export const glossarySources = data.sources as Record<string, {label: string; url: string}>;
export const glossaryEntry = (id: string) => glossaryEntries.find(entry => entry.id === id);
export const glossaryPath = (id?: string) => id ? `/glossary/${id}` : "/glossary";
