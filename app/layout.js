import '../styles/globals.css' export const metadata = { title: 'TRAMPO', description: 'TRAMPO app - full prototype'
} export default function RootLayout({ children }){ return ( <html lang="pt-BR"><body>{children} <script dangerouslySetInnerHTML={{__html:` (function(){ try{ if(!localStorage.getItem('trampo_theme')){ const prefers = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; if(prefers) document.documentElement.classList.add('dark'); } }catch(e){} })()
`}}/></body></html> )
}