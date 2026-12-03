'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '@/types';
export function FAQAccordion({items,locale}:{items:FAQItem[];locale:'fa'|'en'}){const [open,setOpen]=useState<string|null>(items[0]?.id??null);return <div className="faq-list">{items.map((item)=><section className={`faq-item ${open===item.id?'open':''}`} key={item.id}><button onClick={()=>setOpen(open===item.id?null:item.id)} aria-expanded={open===item.id}><span>{item.question[locale]}</span><ChevronDown size={18}/></button>{open===item.id&&<p>{item.answer[locale]}</p>}</section>)}</div>}
