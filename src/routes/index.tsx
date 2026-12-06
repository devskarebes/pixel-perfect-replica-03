import { createFileRoute } from "@tanstack/react-router";
import { Shell } from '@/components/dromon/shell';
import { HomePage } from '@/features/dashboard';

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head:()=>({meta:[{title:'DROMON | Gestão de refeições'},{name:'description',content:'Solicitação e acompanhamento de refeições da equipe no DROMON.'},{property:'og:title',content:'DROMON | Gestão de refeições'},{property:'og:description',content:'Solicitação e acompanhamento de refeições da equipe no DROMON.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Shell area="home"><HomePage/></Shell>;
}
