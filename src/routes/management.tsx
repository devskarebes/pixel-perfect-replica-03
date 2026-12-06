import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { Management } from '@/features/dashboard';
export const Route = createFileRoute('/management')({
 head:()=>({meta:[{title:'Visão gerencial | DROMON'},{name:'description',content:'Indicadores de pedidos e refeições do DROMON.'},{property:'og:title',content:'Visão gerencial | DROMON'},{property:'og:description',content:'Indicadores de pedidos e refeições do DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="management"><Management/></Shell>;}
