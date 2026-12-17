"use client";
import {formatTeeth} from "@/domain/teeth";
import {useState} from "react";
import {useExamStore} from "@/store/examination-store";
import {PERFORMED_CATALOG,groupedPerformedTexts} from "@/domain/performed-treatment";
import {buildVisit,templateSteps,visitTemplates,visitConflict,type Options} from "@/domain/visit-templates";
import {ALL_TEETH,PRIMARY_TEETH,surfacesFor} from "@/domain/teeth";
import type {PerformedAct} from "@/domain/types";

export function VisitTemplate({visitId="visit-current",performedAt,firstAid=false}:{visitId?:string;performedAt?:string;firstAid?:boolean}){
  const s=useExamStore();
  const [index,setIndex]=useState(firstAid?2:0);
  const t=visitTemplates[index];
  const [enabled,setEnabled]=useState<PerformedAct["kind"][]>(t.steps);
  const [opts,setOpts]=useState<Options>({});
  const [saved,setSaved]=useState<string[]>([]);
  const steps=templateSteps(t);
  const selected=steps.filter(k=>enabled.includes(k));
  const acts=buildVisit(s.draft,s.selected,selected,opts,visitId,performedAt);
  const conflict=visitConflict(s.draft,acts);
  const savedHere=saved.length>0&&saved.every(id=>s.draft.performedActs?.some(a=>a.id===id&&a.target.type==="tooth"&&a.target.teeth.some(n=>s.selected.includes(n))))&&acts.length===saved.length;
  const filling=enabled.some(k=>k==="composite-filling"||k==="temporary-filling");
  const choice=(key:keyof Options,label:string,values:string[])=><label className="text-xs font-semibold">{label}
    <select aria-label={label} className="mt-1 block w-full rounded-lg border bg-white p-2" value={opts[key]??""} onChange={e=>setOpts({...opts,[key]:e.target.value||undefined})}>
      <option value="">— Не выбрано —</option>{values.map(v=><option key={v}>{v}</option>)}
    </select></label>;
  function apply(){
    if(!acts.length||conflict||!confirm("Подтвердить все отмеченные действия для зубов "+formatTeeth(s.selected)+"?\n"+groupedPerformedTexts(acts).join("\n")))return;
    const confirmed=acts.map(a=>({...a,id:crypto.randomUUID()}));
    s.update(d=>{d.performedActs??=[];d.performedActs.push(...confirmed)});
    setSaved(confirmed.map(a=>a.id));
  }
  return <section className="space-y-3 rounded-xl border border-teal-200 bg-teal-50 p-3">
    <div className="label">Готовое лечение</div>
    <select aria-label="Шаблон лечения" className="w-full rounded-lg border bg-white p-2 font-semibold" value={index} onChange={e=>{
      const i=Number(e.target.value);setIndex(i);setEnabled(visitTemplates[i].steps);setOpts({});setSaved([]);
    }}>{visitTemplates.map((v,i)=><option key={v.name} value={i}>{v.name}</option>)}</select>
    <div className="flex flex-wrap items-center gap-1">
      <select aria-label="Добавить зуб FDI" className="rounded-lg border bg-white p-2 text-sm" value="" onChange={e=>s.select(Number(e.target.value))}>
        <option value="" disabled>+ Зуб FDI</option>{[ALL_TEETH,PRIMARY_TEETH].map((arr,i)=><optgroup key={i} label={i?"Молочные":"Постоянные"}>{arr.map(n=><option key={n} disabled={s.selected.includes(n)}>{n}</option>)}</optgroup>)}
      </select>{s.selected.map(n=><button className="chip chip-on" key={n} onClick={()=>s.select(n)}>{n} ×</button>)}
    </div>
    {filling&&s.selected.length>0&&<div className="flex flex-wrap gap-1">{surfacesFor(s.selected[0]).filter(x=>s.selected.every(n=>surfacesFor(n).includes(x))).map(x=><button className="chip" key={x} aria-pressed={s.selected.every(n=>s.draft.teeth[n].surfaces.includes(x))} onClick={()=>s.toggleSurface(x)}>{x} {s.selected.every(n=>s.draft.teeth[n].surfaces.includes(x))?"✓":""}</button>)}</div>}
    <div className="grid grid-cols-2 gap-2">
      {filling&&choice("material","Материал пломбы",["Filtek","Profil","IRM","Ledermix"])}
      {(filling||enabled.some(k=>["temporary-crown-placement","crown-permanent-cementation","bridge-permanent-cementation","fixed-shade-selection"].includes(k)))&&choice("shade","Цвет",["A1","A2","A3","A3.5","A4","B1","B2","B3","B4","C1","C2","C3","C4","D2","D3","D4"])}
      {(enabled.includes("fiber-post-core")||enabled.includes("direct-core"))&&choice("core","Материал культи",["Core-Flo DC","Gradia"])}
      {enabled.some(k=>k.includes("cementation"))&&choice("cement","Цемент",["Temp-Bond","Fuji","Ketac","U200"])}
      {enabled.includes("anesthesia")&&choice("technique","Вид анестезии",["Инфильтрационная","Проводниковая (блок)"])}
      {enabled.includes("anesthesia")&&choice("agent","Анестетик",["Articaine 4% 1:100,000","Articaine 4% 1:200,000"])}
      {enabled.includes("anesthesia")&&opts.agent&&choice("amount","Объём",["0.5 ml","1 ml","1.7 ml","3.4 ml","5.1 ml"])}
    </div>
    <p className="text-xs">Оставьте только выполненные этапы. Параметры общие для выбранных зубов.</p>
    {steps.map(k=><label className="flex items-center gap-2 text-sm" key={k}><input type="checkbox" checked={enabled.includes(k)} onChange={e=>setEnabled(e.target.checked?[...enabled,k]:enabled.filter(v=>v!==k))}/>{PERFORMED_CATALOG.find(x=>x.kind===k)?.ru}</label>)}
    {!!acts.length&&<div dir="rtl" className="rounded-lg bg-white p-2 text-sm">{groupedPerformedTexts(acts).map((line,i)=><p key={i}>{line}</p>)}</div>}
    {conflict&&!savedHere&&<p className="text-xs text-red-800">{conflict}</p>}
    <button className="btn btn-primary w-full" disabled={!acts.length||!!conflict} onClick={apply}>Подтвердить лечение и добавить</button>
    {savedHere&&<p role="status" className="text-xs">Добавлено в проведённое лечение · {t.name}. Для исправления отмените действие.</p>}
    {!!s.selected.length&&<button className="btn w-full text-xs" onClick={()=>{s.clearSelection();setOpts({});setSaved([])}}>Снять выбор зубов и очистить параметры</button>}
  </section>;
}
