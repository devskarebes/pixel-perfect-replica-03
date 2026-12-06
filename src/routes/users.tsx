import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { UsersPage } from '@/features/users';
export const Route = createFileRoute('/users')({
 head:()=>({meta:[{title:'Usuários | DROMON'},{name:'description',content:'Gestão das contas de apontadores do DROMON.'},{property:'og:title',content:'Usuários | DROMON'},{property:'og:description',content:'Gestão das contas de apontadores do DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="users"><UsersPage/></Shell>;}
