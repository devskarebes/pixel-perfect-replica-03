import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { Account } from '@/features/account';
export const Route = createFileRoute('/account')({
 head:()=>({meta:[{title:'Minha conta | DROMON'},{name:'description',content:'Segurança e dados de acesso do DROMON.'},{property:'og:title',content:'Minha conta | DROMON'},{property:'og:description',content:'Segurança e dados de acesso do DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="account"><Account/></Shell>;}
