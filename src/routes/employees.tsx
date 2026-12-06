import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { Catalog } from '@/features/catalogs';
export const Route = createFileRoute('/employees')({
 head:()=>({meta:[{title:'Funcionários | DROMON'},{name:'description',content:'Cadastro e consulta de colaboradores do DROMON.'},{property:'og:title',content:'Funcionários | DROMON'},{property:'og:description',content:'Cadastro e consulta de colaboradores do DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="employees"><Catalog kind="employees"/></Shell>;}
