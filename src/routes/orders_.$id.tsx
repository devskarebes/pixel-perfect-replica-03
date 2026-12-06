import { createFileRoute } from '@tanstack/react-router';
import { Shell } from '@/components/dromon/shell';
import { OrderDetail } from '@/features/order-detail';
export const Route=createFileRoute('/orders_/$id')({head:()=>({meta:[{title:'Detalhes do pedido | DROMON'},{name:'description',content:'Itens, revisão e situação do pedido de refeições no DROMON.'},{property:'og:title',content:'Detalhes do pedido | DROMON'},{property:'og:description',content:'Itens, revisão e situação do pedido de refeições no DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Page});
function Page(){const {id}=Route.useParams();return <Shell area="orders"><OrderDetail id={id}/></Shell>;}
