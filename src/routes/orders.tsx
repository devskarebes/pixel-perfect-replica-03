import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { Orders } from '@/features/orders';
export const Route = createFileRoute('/orders')({
 head:()=>({meta:[{title:'Pedidos | DROMON'},{name:'description',content:'Acompanhamento e gestão de pedidos de refeições no DROMON.'},{property:'og:title',content:'Pedidos | DROMON'},{property:'og:description',content:'Acompanhamento e gestão de pedidos de refeições no DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="orders"><Orders/></Shell>;}
