import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { Catalog } from '@/features/catalogs';
export const Route = createFileRoute('/work-locations')({
 head:()=>({meta:[{title:'Locais de trabalho | DROMON'},{name:'description',content:'Locais de consumo de refeições do DROMON.'},{property:'og:title',content:'Locais de trabalho | DROMON'},{property:'og:description',content:'Locais de consumo de refeições do DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component:Page,
});
function Page() {return <Shell area="locations"><Catalog kind="locations"/></Shell>;}
