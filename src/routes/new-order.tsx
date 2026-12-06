import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { NewOrder } from '@/features/new-order';
export const Route = createFileRoute('/new-order')({
 head:()=>({meta:[{title:'Novo pedido | DROMON'},{name:'description',content:'Solicitação de refeições para colaboradores no DROMON.'},{property:'og:title',content:'Novo pedido | DROMON'},{property:'og:description',content:'Solicitação de refeições para colaboradores no DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="new-order"><NewOrder/></Shell>;}
