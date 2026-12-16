import type { Jaw, Surface, ToothState } from "./types";

export const UPPER = [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28];
export const LOWER = [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38];
export const ALL_TEETH = [...UPPER, ...LOWER];

export const PRIMARY_UPPER = [55,54,53,52,51,61,62,63,64,65];
export const PRIMARY_LOWER = [85,84,83,82,81,71,72,73,74,75];
export const PRIMARY_TEETH = [...PRIMARY_UPPER, ...PRIMARY_LOWER];
export const isFDI = (n:number) => ALL_TEETH.includes(n) || PRIMARY_TEETH.includes(n);
export const jawFor = (n: number): Jaw => [1,2,5,6].includes(Math.floor(n / 10)) ? "upper" : "lower";
export const quadrantFor = (n: number) => Math.floor(n / 10);
export const positionFor = (n: number) => n % 10;
export const surfacesFor = (n: number): Surface[] => positionFor(n) <= 3
  ? ["M", "D", "B", jawFor(n)==="upper" ? "P" : "L", "I", "C"]
  : ["M", "D", "O", "B", jawFor(n)==="upper" ? "P" : "L", "C"];

export const emptyTooth = (number: number): ToothState => ({
  number, missing: false, findings: [], surfaces: [], symptoms: [], treatments: []
});

export const emptyTeeth = () => Object.fromEntries([...ALL_TEETH,...PRIMARY_TEETH].map(n => [n, emptyTooth(n)])) as Record<number, ToothState>;

export const areAdjacent = (a: number, b: number) => quadrantFor(a) === quadrantFor(b) && Math.abs(positionFor(a) - positionFor(b)) === 1;
export const sameSide = (numbers: number[]) => numbers.every(n => [1,4,5,8].includes(quadrantFor(n))) || numbers.every(n => [2,3,6,7].includes(quadrantFor(n)));

// Keep separate arches, dentitions and surface labels. Never infer missing positions.
export function toothRanges(labels:readonly (string|number)[]):string[]{
  const byNumber=new Map<number,string>();
  const raw=labels.map(String);
  for(const label of raw){
    const n=Number(label.slice(0,2)),suffix=label.slice(2);
    if(!isFDI(n)||byNumber.has(n)&&byNumber.get(n)!==suffix)return raw;
    byNumber.set(n,suffix);
  }
  const result:string[]=[];
  for(const arch of [UPPER,LOWER,PRIMARY_UPPER,PRIMARY_LOWER]){
    for(let i=0;i<arch.length;i++){
      const first=i,start=arch[i],suffix=byNumber.get(start);
      if(suffix===undefined)continue;
      while(i+1<arch.length&&byNumber.get(arch[i+1])===suffix)i++;
      if(i-first<2)result.push(...arch.slice(first,i+1).map(n=>n+suffix));
      else result.push(start+"-"+arch[i]+suffix);
    }
  }
  return result.length===raw.length?raw:result;
}
export const formatTeeth=(teeth:readonly number[])=>toothRanges(teeth).join(", ");
