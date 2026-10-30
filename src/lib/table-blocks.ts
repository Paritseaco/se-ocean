/** Adapt the legacy plain-text table shape without changing its content. */
export function plainTextTable(headers:string[],rows:string[][]){
 return {_type:'table',_key:'legacy-table',hasHeaderRow:true,rows:[headers,...rows].map((cells,r)=>({_type:'tableRow',_key:`row-${r}`,cells:cells.map((text,c)=>({_type:'tableCell',_key:`cell-${r}-${c}`,isHeader:r===0,content:[{_type:'span',_key:`text-${r}-${c}`,text,marks:[]}]}))}))};
}
