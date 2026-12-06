import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { Codes } from '@/features/codes';
export const Route = createFileRoute('/authorization-codes')({
 head:()=>({meta:[{title:'Códigos de autorização | DROMON'},{name:'description',content:'Autorizações de solicitação de refeições do DROMON.'},{property:'og:title',content:'Códigos de autorização | DROMON'},{property:'og:description',content:'Autorizações de solicitação de refeições do DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="codes"><Codes/></Shell>;}
