import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import Home from './page';
import './globals.css';
// O build entrega a página já pronta no HTML (scripts/prerender.mjs); o React só a hidrata. No `pnpm dev` o #root vem vazio.
// Ao abrir ou recarregar, o site sempre começa no topo (hero). Sem isso, o navegador do celular devolvia a
// pessoa para onde ela tinha parado da última vez, ou para a seção do último link do menu (#profissionais etc.).
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(!location.hash)window.scrollTo(0,0);
// Os links internos rolam até a seção sem gravar o #seção no endereço, para a próxima abertura não cair lá embaixo.
// O link "Pular para o conteúdo" segue o comportamento padrão, que leva o foco do teclado junto.
document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=(event.target as Element|null)?.closest?.('a[href^="#"]');
  const id=link?.getAttribute('href')?.slice(1);
  if(!id||id==='conteudo')return;
  const target=document.getElementById(id);
  if(!target)return;
  event.preventDefault();
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  target.scrollIntoView({block:'start'});
});
const root=document.getElementById('root')!;
if(root.hasChildNodes())hydrateRoot(root,<Home/>);else createRoot(root).render(<Home/>);
