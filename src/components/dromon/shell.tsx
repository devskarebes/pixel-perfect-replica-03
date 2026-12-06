import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import { Home, ClipboardList, Users, MapPin, UserRoundCog, KeyRound, ChartNoAxesCombined, UserRound, LogOut, Menu, Plus, X } from 'lucide-react';
import { Brand, Login, useAuth } from '@/features/auth';
import { allowed, roleNames } from '@/utils/domain';
import { Button } from '@/components/ui/button';
const navigation = [
 {to:'/',label:'Início',area:'home',icon:Home},
 {to:'/new-order',label:'Novo pedido',area:'new-order',icon:Plus},
 {to:'/orders',label:'Pedidos',area:'orders',icon:ClipboardList},
 {to:'/employees',label:'Funcionários',area:'employees',icon:Users},
 {to:'/work-locations',label:'Locais de trabalho',area:'locations',icon:MapPin},
 {to:'/users',label:'Usuários',area:'users',icon:UserRoundCog},
 {to:'/authorization-codes',label:'Códigos de autorização',area:'codes',icon:KeyRound},
 {to:'/management',label:'Visão gerencial',area:'management',icon:ChartNoAxesCombined},
] as const;
export function Shell({children,area}:{children:ReactNode;area:string}){
 const {user,logout}=useAuth();const [menu,setMenu]=useState(false);const path=useLocation().pathname;const navigate=useNavigate();
 useEffect(()=>{setMenu(false);},[path]);
 useEffect(()=>{if(user?.mustChangePassword && area!=='account')navigate({to:'/account'});else if(user?.role==='MANAGEMENT'&&area==='home')navigate({to:'/management'});},[user,area]);
 if(!user)return <Login/>;
 const permitted=allowed(user.role,area)&&(!user.mustChangePassword||area==='account');
 return <div><a className="sr-only focus:not-sr-only" href="#main">Ir para o conteúdo</a>{menu&&<div className="menu-backdrop" onClick={()=>setMenu(false)} aria-hidden="true"/>}<aside className={`app-sidebar ${menu?'menu-open':''}`}><Brand compact/><div className="nav-caption">PRINCIPAL</div><nav aria-label="Navegação principal">{!user.mustChangePassword&&navigation.filter(item=>allowed(user.role,item.area)).map(item=><Link key={item.to} to={item.to} className={`nav-item ${(item.to==='/'?path==='/':path.startsWith(item.to))?'is-active':''}`}><item.icon/><span>{item.area==='orders'&&user.role==='SEGMENT_CLERK'?'Meus pedidos':item.label}</span></Link>)}</nav><div className="sidebar-bottom"><Link to="/account" className={`nav-item ${path==='/account'?'is-active':''}`}><UserRound/>Minha conta</Link><Button variant="ghost" className="nav-item w-full justify-start" onClick={()=>void logout()}><LogOut/>Sair do sistema</Button><p>DROMON · Gestão de refeições</p></div></aside><div className="app-body"><header className="app-header"><Button variant="ghost" size="icon" className="mobile-menu" aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</Button><div className="breadcrumb">DROMON <span className="mx-3">/</span><strong>{area==='account'?'Minha conta':navigation.find(n=>n.area===area)?.label||'Pedidos'}</strong></div><div className="header-user"><div className="avatar">{user.login?.slice(0,2).toUpperCase()}</div><div className="user-detail"><strong>{user.login}</strong><small>{roleNames[user.role]}</small></div><Button variant="ghost" size="icon" aria-label="Sair do sistema" title="Sair do sistema" onClick={()=>void logout()}><LogOut size={17}/></Button></div></header><main id="main" className="main-content">{permitted?children:<div className="notice" role="alert">{user.mustChangePassword?'Troque sua senha para continuar.':'Você não tem acesso a esta área.'}</div>}</main></div></div>;
}
