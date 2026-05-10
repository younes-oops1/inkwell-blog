import { useState, useEffect } from "react";
import {
  Home, FileText, Settings, Activity, Key, Link2, Upload, Shield,
  LogOut, Plus, Search, Pencil, Trash2, Eye, EyeOff, Tag, Calendar,
  RefreshCw, Copy, X, Download, Check, Globe, Lock, AlertCircle,
  ArrowLeft, ExternalLink, Users, BarChart2, BookOpen, Zap, Hash,
  ChevronRight, Menu, Bell
} from "lucide-react";

// ─── Styles ──────────────────────────────────────────────────────────────────

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Mono:wght@400;500&family=Nunito:wght@400;500;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#0d0d12;--sidebar:#111118;--card:#16161e;--card2:#1c1c26;
    --border:#22222e;--text:#ddd8d0;--muted:#6e6e85;
    --accent:#c9a227;--accent-dim:rgba(201,162,39,0.12);--accent-hover:#e0b83a;
    --danger:#e05252;--success:#52c98b;--info:#5285e0;
  }
  body{background:var(--bg);color:var(--text);font-family:'Nunito',sans-serif;}
  .font-display{font-family:'Lora',serif;}
  .font-mono{font-family:'DM Mono',monospace;}

  .sl{display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:8px;cursor:pointer;transition:all .15s;color:var(--muted);font-size:14px;font-weight:600;}
  .sl:hover{background:rgba(255,255,255,0.04);color:var(--text);}
  .sl.active{background:var(--accent-dim);color:var(--accent);}

  .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:8px;border:none;cursor:pointer;font-size:14px;font-weight:600;font-family:'Nunito',sans-serif;transition:all .15s;}
  .btn:disabled{opacity:.5;cursor:not-allowed;}
  .btn-primary{background:var(--accent);color:#0d0d12;}
  .btn-primary:hover:not(:disabled){background:var(--accent-hover);}
  .btn-ghost{background:transparent;color:var(--muted);border:1px solid var(--border);}
  .btn-ghost:hover:not(:disabled){color:var(--text);border-color:var(--muted);}
  .btn-danger{background:rgba(224,82,82,.12);color:var(--danger);border:1px solid transparent;}
  .btn-danger:hover:not(:disabled){background:rgba(224,82,82,.22);}
  .btn-sm{padding:5px 10px;font-size:12px;}

  .card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;}
  .input{background:var(--card2);border:1px solid var(--border);border-radius:8px;padding:9px 14px;color:var(--text);font-family:'Nunito',sans-serif;font-size:14px;outline:none;transition:border-color .15s;width:100%;}
  .input:focus{border-color:var(--accent);}
  .input::placeholder{color:var(--muted);}
  select.input{appearance:none;}

  .badge{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;}
  .bg{background:rgba(110,110,133,.12);color:var(--muted);}
  .ba{background:var(--accent-dim);color:var(--accent);}
  .bg2{background:rgba(82,201,139,.12);color:var(--success);}
  .br{background:rgba(224,82,82,.12);color:var(--danger);}
  .bb{background:rgba(82,133,224,.12);color:var(--info);}

  .post-card{background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;}
  .post-card:hover{border-color:rgba(201,162,39,.3);transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,.3);}

  .tag-pill{display:inline-flex;align-items:center;gap:3px;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,.05);color:var(--muted);font-size:11px;font-weight:600;cursor:pointer;transition:all .15s;border:1px solid var(--border);}
  .tag-pill:hover,.tag-pill.active{color:var(--accent);border-color:rgba(201,162,39,.3);}

  .tbl{width:100%;border-collapse:collapse;}
  .tbl th{text-align:left;padding:10px 14px;font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;border-bottom:1px solid var(--border);}
  .tbl td{padding:12px 14px;font-size:14px;border-bottom:1px solid rgba(34,34,46,.6);vertical-align:middle;}
  .tbl tr:last-child td{border-bottom:none;}
  .tbl tr:hover td{background:rgba(255,255,255,.02);}

  .overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;z-index:1000;backdrop-filter:blur(4px);}
  .modal-box{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:28px;max-width:480px;width:90%;}

  .toggle-wrap{position:relative;display:inline-block;width:38px;height:22px;}
  .toggle-wrap input{opacity:0;width:0;height:0;}
  .toggle-slider{position:absolute;inset:0;background:var(--border);border-radius:22px;cursor:pointer;transition:.2s;}
  .toggle-slider:before{content:'';position:absolute;height:16px;width:16px;left:3px;bottom:3px;background:var(--muted);border-radius:50%;transition:.2s;}
  .toggle-wrap input:checked+.toggle-slider{background:var(--accent-dim);}
  .toggle-wrap input:checked+.toggle-slider:before{transform:translateX(16px);background:var(--accent);}

  @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  .fade-in{animation:fadeIn .25s ease;}
  @keyframes spin{to{transform:rotate(360deg)}}
  .spin{animation:spin 1s linear infinite;}

  .tab-btn{background:none;border:none;padding:8px 18px;cursor:pointer;font-size:14px;font-weight:600;font-family:'Nunito',sans-serif;transition:all .15s;border-bottom:2px solid transparent;margin-bottom:-1px;text-transform:capitalize;}

  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}
`;

// ─── Mock Data ────────────────────────────────────────────────────────────────

const USERS = [
  { id:"u1", username:"elara_writes", email:"elara@example.com", role:"admin",     bio:"Building things and writing about them.", avatarUrl:"https://api.dicebear.com/7.x/notionists/svg?seed=elara",  joinedAt:"2024-01-15" },
  { id:"u2", username:"niko_dev",     email:"niko@example.com",  role:"moderator", bio:"TypeScript enthusiast & open-source contributor.", avatarUrl:"https://api.dicebear.com/7.x/notionists/svg?seed=niko",   joinedAt:"2024-02-20" },
  { id:"u3", username:"sarai_m",      email:"sarai@example.com", role:"user",      bio:"Writing about UX and design systems.", avatarUrl:"https://api.dicebear.com/7.x/notionists/svg?seed=sarai",  joinedAt:"2024-03-10" },
];

const INIT_POSTS = [
  { id:"p1", title:"Building a Blog with Next.js 14", content:"<p>Next.js 14 introduces the App Router as stable, bringing a new paradigm to React development. In this article, we explore Server Components, streaming, and partial prerendering to build a fast, SEO-friendly blog.</p><p>The key insight is that the server can now do much more heavy lifting, sending only the interactive bits to the client. This means smaller bundles, faster TTI, and a better user experience overall.</p>", tags:["nextjs","react","typescript"], visibility:"public", authorId:"u1", author:"elara_writes", coverImageUrl:"https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop", createdAt:"2024-11-01", updatedAt:"2024-11-01", views:1482 },
  { id:"p2", title:"Drizzle ORM vs Prisma: A Practical Comparison", content:"<p>Both Drizzle and Prisma have become popular choices for TypeScript database access. Each has distinct strengths depending on your use case, team size, and deployment environment.</p><p>Drizzle shines in serverless environments due to its lightweight runtime with no query engine process. Prisma offers a more feature-rich experience with its studio, migrations, and broader ecosystem.</p>", tags:["database","typescript","orm"], visibility:"public", authorId:"u2", author:"niko_dev", coverImageUrl:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop", createdAt:"2024-11-05", updatedAt:"2024-11-05", views:843 },
  { id:"p3", title:"The Art of Component Design", content:"<p>Good component design is at the heart of maintainable React applications. The principles are simple: single responsibility, clear interfaces, and minimal coupling.</p><p>In practice, this means resisting the urge to create mega-components that do everything, and instead building small, composable pieces that can be tested and reused independently.</p>", tags:["react","design","ux"], visibility:"public", authorId:"u3", author:"sarai_m", coverImageUrl:"https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop", createdAt:"2024-11-08", updatedAt:"2024-11-08", views:621 },
  { id:"p4", title:"Private Notes: Q4 Planning", content:"<p>Notes from our Q4 planning session. Roadmap priorities: auth improvements, editor upgrade, API token scoping. Target completion by end of November.</p>", tags:["planning","internal"], visibility:"private", authorId:"u1", author:"elara_writes", coverImageUrl:"", createdAt:"2024-11-10", updatedAt:"2024-11-10", views:3 },
  { id:"p5", title:"Understanding Serverless at Scale", content:"<p>Serverless architectures have matured significantly. Cold starts are largely solved, pricing has become predictable, and the ecosystem of managed services is rich.</p><p>The real challenge now is observability — understanding what's happening across hundreds of ephemeral functions. Tools like Axiom, Baselime, and Lumigo have risen to address this.</p>", tags:["serverless","cloud","architecture"], visibility:"public", authorId:"u1", author:"elara_writes", coverImageUrl:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop", createdAt:"2024-11-12", updatedAt:"2024-11-12", views:967 },
  { id:"p6", title:"Design Tokens and the Future of CSS", content:"<p>Design tokens bridge the gap between design and development. By encoding decisions like color, spacing, and typography into named variables, teams can maintain consistency across platforms without manual synchronisation.</p>", tags:["css","design","tokens"], visibility:"public", authorId:"u3", author:"sarai_m", coverImageUrl:"https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop", createdAt:"2024-11-14", updatedAt:"2024-11-14", views:445 },
];

const INIT_TOKENS = [
  { id:"t1", name:"CI/CD Pipeline", prefix:"bp_ci_", scopes:["posts:write","export"],       createdAt:"2024-10-01", lastUsed:"2024-11-14", revoked:false },
  { id:"t2", name:"Mobile App",     prefix:"bp_mo_", scopes:["posts:read"],                  createdAt:"2024-10-15", lastUsed:"2024-11-13", revoked:false },
  { id:"t3", name:"Old Integration",prefix:"bp_ol_", scopes:["posts:read","export"],         createdAt:"2024-09-01", lastUsed:"2024-10-02", revoked:true  },
];

const INIT_LINKS = [
  { id:"sl1", postId:"p4", postTitle:"Private Notes: Q4 Planning",     token:"shr_abc123xyz", expiresAt:"2024-12-01", createdAt:"2024-11-10", views:5,  revoked:false },
  { id:"sl2", postId:"p2", postTitle:"Drizzle ORM vs Prisma",          token:"shr_def456uvw", expiresAt:"2024-11-20", createdAt:"2024-11-08", views:23, revoked:false },
  { id:"sl3", postId:"p1", postTitle:"Building a Blog with Next.js 14",token:"shr_ghi789rst", expiresAt:"2024-11-01", createdAt:"2024-10-25", views:11, revoked:true  },
];

const INIT_ACTIVITY = [
  { id:"a1", userId:"u1", user:"elara_writes", event:"login",              detail:"Logged in from Chrome / macOS",                  ip:"192.168.1.1", createdAt:"2024-11-14 09:12" },
  { id:"a2", userId:"u1", user:"elara_writes", event:"post_created",       detail:"Created: Understanding Serverless at Scale",      ip:"192.168.1.1", createdAt:"2024-11-12 14:33" },
  { id:"a3", userId:"u2", user:"niko_dev",     event:"post_created",       detail:"Created: Drizzle ORM vs Prisma",                  ip:"10.0.0.5",    createdAt:"2024-11-05 11:20" },
  { id:"a4", userId:"u1", user:"elara_writes", event:"export",             detail:"Exported 5 posts as JSON",                       ip:"192.168.1.1", createdAt:"2024-11-03 16:45" },
  { id:"a5", userId:"u3", user:"sarai_m",      event:"login",              detail:"Logged in from Safari / iOS",                    ip:"172.16.0.3",  createdAt:"2024-11-08 08:50" },
  { id:"a6", userId:"u1", user:"elara_writes", event:"token_created",      detail:"Created API token: CI/CD Pipeline",               ip:"192.168.1.1", createdAt:"2024-10-01 10:00" },
  { id:"a7", userId:"u2", user:"niko_dev",     event:"share_link_created", detail:"Share link for: Drizzle ORM vs Prisma",           ip:"10.0.0.5",    createdAt:"2024-11-08 11:30" },
  { id:"a8", userId:"u1", user:"elara_writes", event:"import",             detail:"Imported 3 posts from JSON",                     ip:"192.168.1.1", createdAt:"2024-09-15 14:00" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmt = d => new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});

const eventBadge = e => {
  if(e==="login") return "bb";
  if(e.startsWith("post")) return "ba";
  if(e==="export"||e==="import") return "bg2";
  return "bg";
};

const scopeClass = { "posts:read":"bb","posts:write":"ba","export":"bg2","import":"bg2","links":"bg" };

// ─── Primitives ────────────────────────────────────────────────────────────────

const Av = ({url,name,size=32}) => url
  ? <img src={url} alt={name} style={{width:size,height:size,borderRadius:"50%",objectFit:"cover",background:"#222",flexShrink:0}} />
  : <div style={{width:size,height:size,borderRadius:"50%",background:"var(--accent-dim)",color:"var(--accent)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*.38,fontWeight:700,flexShrink:0}}>{name?.[0]?.toUpperCase()}</div>;

const Bdg = ({cls="bg",children}) => <span className={`badge ${cls}`}>{children}</span>;

const Lbl = ({children}) => <label style={{fontSize:12,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em",display:"block",marginBottom:6}}>{children}</label>;

const FG = ({label,hint,children}) => (
  <div style={{marginBottom:18}}>
    {label && <Lbl>{label}</Lbl>}
    {children}
    {hint && <p style={{fontSize:12,color:"var(--muted)",marginTop:5}}>{hint}</p>}
  </div>
);

const Modal = ({title,onClose,children}) => (
  <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
    <div className="modal-box fade-in">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <h3 className="font-display" style={{fontSize:20}}>{title}</h3>
        <button className="btn btn-ghost btn-sm" style={{padding:"5px 8px"}} onClick={onClose}><X size={16}/></button>
      </div>
      {children}
    </div>
  </div>
);

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const NAV = [
  {group:"Content",items:[{id:"home",icon:Home,label:"Home"},{id:"my-posts",icon:FileText,label:"My Posts"},{id:"new-post",icon:Plus,label:"New Post"}]},
  {group:"Account",items:[{id:"settings",icon:Settings,label:"Settings"},{id:"activity",icon:Activity,label:"Activity Log"}]},
  {group:"Access",items:[{id:"api-tokens",icon:Key,label:"API Tokens"},{id:"share-links",icon:Link2,label:"Share Links"},{id:"import-export",icon:Upload,label:"Import / Export"}]},
];

const ADMIN_NAV = [
  {id:"admin",icon:BarChart2,label:"Dashboard"},
  {id:"admin-posts",icon:BookOpen,label:"All Posts"},
  {id:"admin-users",icon:Users,label:"Users"},
  {id:"admin-activity",icon:Zap,label:"All Activity"},
];

function Sidebar({page,setPage,user,onLogout}) {
  const isMod = user?.role==="moderator";
  const isAdmin = user?.role==="admin";
  return (
    <div style={{width:220,background:"var(--sidebar)",borderRight:"1px solid var(--border)",display:"flex",flexDirection:"column",height:"100vh",position:"fixed",top:0,left:0,padding:"0 10px 20px",overflowY:"auto"}}>
      {/* Logo */}
      <div style={{padding:"20px 8px 16px",borderBottom:"1px solid var(--border)",marginBottom:12}}>
        <div className="font-display" style={{fontSize:20,fontWeight:600}}>✦ <span style={{color:"var(--accent)"}}>Inkwell</span></div>
        <div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>Blog Platform</div>
      </div>
      {/* Nav groups */}
      {NAV.map(g=>(
        <div key={g.group} style={{marginBottom:20}}>
          <div style={{fontSize:10,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.1em",padding:"0 14px",marginBottom:4}}>{g.group}</div>
          {g.items.map(item=>(
            <div key={item.id} className={`sl${page===item.id?" active":""}`} onClick={()=>setPage(item.id)}>
              <item.icon size={15}/>{item.label}
            </div>
          ))}
        </div>
      ))}
      {/* Admin */}
      {(isAdmin||isMod)&&(
        <div style={{marginBottom:20}}>
          <div style={{fontSize:10,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.1em",padding:"0 14px",marginBottom:4}}>Admin</div>
          {ADMIN_NAV.filter(i=>!(isMod&&(i.id==="admin"||i.id==="admin-users"))).map(item=>(
            <div key={item.id} className={`sl${page===item.id?" active":""}`} onClick={()=>setPage(item.id)}>
              <item.icon size={15}/>{item.label}
            </div>
          ))}
        </div>
      )}
      <div style={{flex:1}}/>
      {/* User */}
      <div style={{borderTop:"1px solid var(--border)",paddingTop:14}}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"6px 8px",borderRadius:8,cursor:"pointer"}} onClick={()=>setPage("settings")}>
          <Av url={user?.avatarUrl} name={user?.username} size={32}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user?.username}</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>{user?.role}</div>
          </div>
        </div>
        <div className="sl" style={{marginTop:4}} onClick={onLogout}><LogOut size={14}/>Log out</div>
      </div>
    </div>
  );
}

// ─── Home ─────────────────────────────────────────────────────────────────────

function Home_({user,posts,setPage,setPost}) {
  const [q,setQ]=useState("");
  const [tag,setTag]=useState("");
  const allTags=[...new Set(posts.flatMap(p=>p.tags))];
  const visible=posts.filter(p=>{
    if(!user&&p.visibility!=="public") return false;
    const lq=q.toLowerCase();
    if(lq&&!p.title.toLowerCase().includes(lq)&&!p.content.toLowerCase().includes(lq)&&!p.tags.some(t=>t.includes(lq))&&!p.author.toLowerCase().includes(lq)) return false;
    if(tag&&!p.tags.includes(tag)) return false;
    return true;
  });
  return (
    <div className="fade-in">
      <div style={{marginBottom:32,paddingBottom:28,borderBottom:"1px solid var(--border)"}}>
        <h1 className="font-display" style={{fontSize:36,fontWeight:600,marginBottom:8,letterSpacing:"-0.5px"}}>
          {user?`Welcome back, ${user.username.split("_")[0]}`:"Inkwell"}
        </h1>
        <p style={{color:"var(--muted)",fontSize:15}}>{user?"Your thoughts, your platform.":"A thoughtful place for long-form writing."}</p>
      </div>
      {/* Search */}
      <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
        <div style={{position:"relative",flex:1,minWidth:200}}>
          <Search size={14} style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}}/>
          <input className="input" placeholder="Search posts, tags, authors…" value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:34}}/>
        </div>
      </div>
      {/* Tags */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:24}}>
        <span className={`tag-pill${!tag?" active":""}`} onClick={()=>setTag("")}>All</span>
        {allTags.map(t=><span key={t} className={`tag-pill${tag===t?" active":""}`} onClick={()=>setTag(tag===t?"":t)}><Hash size={10}/>{t}</span>)}
      </div>
      {/* Grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:20}}>
        {visible.map(p=>(
          <div key={p.id} className="post-card" onClick={()=>{setPost(p);setPage("post-view");}}>
            {p.coverImageUrl&&<img src={p.coverImageUrl} alt="" style={{width:"100%",height:180,objectFit:"cover"}}/>}
            <div style={{padding:18,flex:1,display:"flex",flexDirection:"column"}}>
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                {p.visibility!=="public"&&<Bdg cls="br"><Lock size={9}/>private</Bdg>}
                {p.tags.slice(0,2).map(t=><Bdg key={t} cls="bg"><Hash size={9}/>{t}</Bdg>)}
              </div>
              <h3 className="font-display" style={{fontSize:17,fontWeight:600,marginBottom:8,lineHeight:1.35}}>{p.title}</h3>
              <p style={{fontSize:13,color:"var(--muted)",marginBottom:14,flex:1,lineHeight:1.55}}>{p.content.replace(/<[^>]+>/g,"").slice(0,90)}…</p>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <Av url={USERS.find(u=>u.id===p.authorId)?.avatarUrl} name={p.author} size={22}/>
                  <span style={{fontSize:12,color:"var(--muted)",fontWeight:600}}>{p.author}</span>
                </div>
                <span style={{fontSize:11,color:"var(--muted)"}}>{fmt(p.createdAt)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!visible.length&&<div style={{textAlign:"center",padding:"60px 0",color:"var(--muted)"}}><Search size={32} style={{marginBottom:12,opacity:.4}}/><p>No posts found.</p></div>}
    </div>
  );
}

// ─── Post View ────────────────────────────────────────────────────────────────

function PostView_({post,user,setPage,onEdit}) {
  const [copied,setCopied]=useState(false);
  if(!post) return null;
  const author=USERS.find(u=>u.id===post.authorId);
  return (
    <div className="fade-in" style={{maxWidth:720}}>
      <button className="btn btn-ghost btn-sm" style={{marginBottom:24}} onClick={()=>setPage("home")}><ArrowLeft size={14}/>Back</button>
      {post.coverImageUrl&&<img src={post.coverImageUrl} alt="" style={{width:"100%",height:280,objectFit:"cover",borderRadius:14,marginBottom:28}}/>}
      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
        {post.visibility!=="public"&&<Bdg cls="br"><Lock size={9}/>private</Bdg>}
        {post.tags.map(t=><span key={t} className="tag-pill"><Hash size={10}/>{t}</span>)}
      </div>
      <h1 className="font-display" style={{fontSize:34,fontWeight:600,marginBottom:16,lineHeight:1.25,letterSpacing:"-0.5px"}}>{post.title}</h1>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:32,paddingBottom:20,borderBottom:"1px solid var(--border)"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <Av url={author?.avatarUrl} name={post.author} size={36}/>
          <div>
            <div style={{fontSize:14,fontWeight:700}}>{post.author}</div>
            <div style={{fontSize:12,color:"var(--muted)"}}>{fmt(post.createdAt)} · {post.views} views</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8}}>
          {user?.id===post.authorId&&<button className="btn btn-ghost btn-sm" onClick={()=>onEdit(post)}><Pencil size={13}/>Edit</button>}
          <button className="btn btn-ghost btn-sm" onClick={()=>{navigator.clipboard?.writeText("https://inkwell.example.com/p/"+post.id);setCopied(true);setTimeout(()=>setCopied(false),2000);}}>
            {copied?<><Check size={13}/>Copied!</>:<><Copy size={13}/>Copy link</>}
          </button>
        </div>
      </div>
      <div style={{fontSize:16,lineHeight:1.85,color:"#ccc8c0"}} dangerouslySetInnerHTML={{__html:post.content+"<br/><p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>"}}/>
    </div>
  );
}

// ─── My Posts ─────────────────────────────────────────────────────────────────

function MyPosts_({user,posts,setPosts,setPage,setEditPost}) {
  const [sel,setSel]=useState([]);
  const [confirmDel,setConfirmDel]=useState(false);
  const mine=posts.filter(p=>p.authorId===user.id);
  const toggle=id=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  const del=()=>{setPosts(p=>p.filter(post=>!sel.includes(post.id)));setSel([]);setConfirmDel(false);};
  return (
    <div className="fade-in">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28}}>
        <div><h2 className="font-display" style={{fontSize:26,marginBottom:4}}>My Posts</h2><p style={{color:"var(--muted)",fontSize:14}}>{mine.length} posts</p></div>
        <div style={{display:"flex",gap:10}}>
          {sel.length>0&&<button className="btn btn-danger btn-sm" onClick={()=>setConfirmDel(true)}><Trash2 size={13}/>Delete ({sel.length})</button>}
          <button className="btn btn-primary" onClick={()=>setPage("new-post")}><Plus size={14}/>New Post</button>
        </div>
      </div>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr>
            <th style={{width:40}}><input type="checkbox" onChange={e=>setSel(e.target.checked?mine.map(p=>p.id):[])} checked={sel.length===mine.length&&mine.length>0}/></th>
            <th>Title</th><th>Tags</th><th>Visibility</th><th>Views</th><th>Date</th><th></th>
          </tr></thead>
          <tbody>{mine.map(p=>(
            <tr key={p.id}>
              <td><input type="checkbox" checked={sel.includes(p.id)} onChange={()=>toggle(p.id)}/></td>
              <td style={{fontWeight:600}}>{p.title}</td>
              <td><div style={{display:"flex",gap:4}}>{p.tags.slice(0,2).map(t=><Bdg key={t} cls="bg">{t}</Bdg>)}</div></td>
              <td><Bdg cls={p.visibility==="public"?"bg2":"br"}>{p.visibility==="public"?<Globe size={9}/>:<Lock size={9}/>}{p.visibility}</Bdg></td>
              <td style={{color:"var(--muted)"}}>{p.views}</td>
              <td style={{color:"var(--muted)",fontSize:13}}>{fmt(p.createdAt)}</td>
              <td>
                <div style={{display:"flex",gap:6}}>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setEditPost(p)}><Pencil size={12}/></button>
                  <button className="btn btn-danger btn-sm" onClick={()=>{setSel([p.id]);setConfirmDel(true);}}><Trash2 size={12}/></button>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
        {!mine.length&&<div style={{padding:40,textAlign:"center",color:"var(--muted)"}}>No posts yet. <span style={{color:"var(--accent)",cursor:"pointer"}} onClick={()=>setPage("new-post")}>Create one →</span></div>}
      </div>
      {confirmDel&&<Modal title="Delete Posts" onClose={()=>setConfirmDel(false)}>
        <p style={{color:"var(--muted)",fontSize:14,marginBottom:20}}>Delete {sel.length} post(s)? This cannot be undone.</p>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
          <button className="btn btn-ghost" onClick={()=>setConfirmDel(false)}>Cancel</button>
          <button className="btn btn-danger" onClick={del}><Trash2 size={13}/>Delete</button>
        </div>
      </Modal>}
    </div>
  );
}

// ─── Post Editor ──────────────────────────────────────────────────────────────

function Editor_({user,posts,setPosts,editPost,setPage,setEditPost}) {
  const isEdit=!!editPost;
  const [form,setForm]=useState({title:editPost?.title||"",content:editPost?.content||"",tags:editPost?.tags?.join(", ")||"",visibility:editPost?.visibility||"public",coverImageUrl:editPost?.coverImageUrl||""});
  const [urlInput,setUrlInput]=useState("");
  const [preview,setPreview]=useState(null);
  const [fetching,setFetching]=useState(false);
  const [saved,setSaved]=useState(false);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));

  const fetchPreview=()=>{
    if(!urlInput) return;
    setFetching(true);
    setTimeout(()=>{setPreview({url:urlInput,title:"Example Article — "+urlInput.replace(/https?:\/\//,"").slice(0,30),description:"Meta description from the linked page. This preview was fetched automatically.",thumb:"https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=300&h=150&fit=crop"});setFetching(false);},1300);
  };

  const save=()=>{
    const tags=form.tags.split(",").map(t=>t.trim()).filter(Boolean);
    if(isEdit){
      setPosts(ps=>ps.map(p=>p.id===editPost.id?{...p,...form,tags,updatedAt:new Date().toISOString().slice(0,10)}:p));
    } else {
      setPosts(ps=>[{id:`p${Date.now()}`,slug:form.title.toLowerCase().replace(/\s+/g,"-"),...form,tags,authorId:user.id,author:user.username,createdAt:new Date().toISOString().slice(0,10),updatedAt:new Date().toISOString().slice(0,10),views:0},...ps]);
    }
    setSaved(true);
    setTimeout(()=>{setSaved(false);setEditPost(null);setPage("my-posts");},900);
  };

  return (
    <div className="fade-in" style={{maxWidth:820}}>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:28}}>
        <button className="btn btn-ghost btn-sm" onClick={()=>{setEditPost(null);setPage("my-posts");}}><ArrowLeft size={14}/></button>
        <h2 className="font-display" style={{fontSize:24}}>{isEdit?"Edit Post":"New Post"}</h2>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 270px",gap:20}}>
        <div>
          <FG label="Title">
            <input className="input" placeholder="Post title…" value={form.title} onChange={f("title")} style={{fontSize:17,fontFamily:"Lora,serif"}}/>
          </FG>
          <FG label="Content (HTML supported)">
            <textarea className="input" rows={12} style={{resize:"vertical",lineHeight:1.7}} placeholder="Write your post here… HTML tags like <p>, <h2>, <strong>, <a> are rendered." value={form.content} onChange={f("content")}/>
          </FG>
          {/* URL Preview */}
          <div className="card" style={{marginBottom:18}}>
            <Lbl>External URL Preview</Lbl>
            <div style={{display:"flex",gap:8,marginBottom:preview?12:0}}>
              <input className="input" placeholder="https://…" value={urlInput} onChange={e=>setUrlInput(e.target.value)} style={{flex:1}} onKeyDown={e=>e.key==="Enter"&&fetchPreview()}/>
              <button className="btn btn-ghost" onClick={fetchPreview} disabled={fetching||!urlInput}>
                {fetching?<RefreshCw size={14} className="spin"/>:<ExternalLink size={14}/>}{fetching?"Fetching…":"Preview"}
              </button>
            </div>
            {preview&&<div style={{display:"flex",gap:12,background:"var(--card2)",borderRadius:8,padding:12,border:"1px solid var(--border)"}}>
              <img src={preview.thumb} alt="" style={{width:80,height:54,objectFit:"cover",borderRadius:6,flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{preview.title}</div>
                <div style={{fontSize:12,color:"var(--muted)",marginBottom:4}}>{preview.description}</div>
                <a href={preview.url} style={{fontSize:11,color:"var(--accent)",textDecoration:"none",wordBreak:"break-all"}}>{preview.url}</a>
              </div>
              <button className="btn btn-ghost btn-sm" style={{alignSelf:"flex-start",padding:"3px 6px"}} onClick={()=>setPreview(null)}><X size={12}/></button>
            </div>}
          </div>
        </div>
        {/* Sidebar */}
        <div>
          <div className="card" style={{marginBottom:14}}>
            <FG label="Visibility">
              <select className="input" value={form.visibility} onChange={f("visibility")}>
                <option value="public">🌐 Public</option>
                <option value="private">🔒 Private</option>
              </select>
            </FG>
            <FG label="Tags" hint="Comma-separated">
              <input className="input" placeholder="react, tutorial, tips" value={form.tags} onChange={f("tags")}/>
            </FG>
            <FG label="Cover Image URL">
              <input className="input" placeholder="https://…" value={form.coverImageUrl} onChange={f("coverImageUrl")}/>
              {form.coverImageUrl&&<img src={form.coverImageUrl} alt="" style={{width:"100%",height:100,objectFit:"cover",borderRadius:6,marginTop:8}} onError={e=>e.target.style.display="none"}/>}
            </FG>
          </div>
          <button className="btn btn-primary" style={{width:"100%"}} onClick={save} disabled={!form.title||saved}>
            {saved?<><Check size={14}/>Saved!</>:isEdit?"Save Changes":"Publish Post"}
          </button>
          <button className="btn btn-ghost" style={{width:"100%",marginTop:8}} onClick={()=>{setEditPost(null);setPage("my-posts");}}>Discard</button>
        </div>
      </div>
    </div>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────────────

function Settings_({user,setUser}) {
  const [tab,setTab]=useState("profile");
  const [form,setForm]=useState({bio:user.bio,avatarUrl:user.avatarUrl});
  const [prefs,setPrefs]=useState({emailNotifs:true,publicProfile:true});
  const [saved,setSaved]=useState(false);
  const save=()=>{setUser({...user,...form});setSaved(true);setTimeout(()=>setSaved(false),2000);};
  const tabs=["profile","preferences","password"];
  return (
    <div className="fade-in" style={{maxWidth:600}}>
      <h2 className="font-display" style={{fontSize:26,marginBottom:24}}>Settings</h2>
      <div style={{display:"flex",gap:4,borderBottom:"1px solid var(--border)",marginBottom:28}}>
        {tabs.map(t=><button key={t} className="tab-btn" style={{color:tab===t?"var(--accent)":"var(--muted)",borderBottomColor:tab===t?"var(--accent)":"transparent"}} onClick={()=>setTab(t)}>{t}</button>)}
      </div>
      {tab==="profile"&&<>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:24,padding:16,background:"var(--card2)",borderRadius:12,border:"1px solid var(--border)"}}>
          <Av url={form.avatarUrl||user.avatarUrl} name={user.username} size={60}/>
          <div>
            <div style={{fontWeight:700,fontSize:16}}>{user.username}</div>
            <div style={{fontSize:13,color:"var(--muted)",marginBottom:6}}>{user.email}</div>
            <Bdg cls={user.role==="admin"?"ba":user.role==="moderator"?"bb":"bg"}>{user.role}</Bdg>
          </div>
        </div>
        <FG label="Avatar URL"><input className="input" value={form.avatarUrl} onChange={e=>setForm(f=>({...f,avatarUrl:e.target.value}))} placeholder="https://…"/></FG>
        <FG label="Bio"><textarea className="input" rows={3} style={{resize:"vertical"}} value={form.bio} onChange={e=>setForm(f=>({...f,bio:e.target.value}))} placeholder="Tell the world about yourself…"/></FG>
      </>}
      {tab==="preferences"&&[["Email notifications","emailNotifs"],["Public profile","publicProfile"]].map(([lbl,k])=>(
        <div key={k} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 0",borderBottom:"1px solid var(--border)"}}>
          <div><div style={{fontWeight:600,fontSize:14,marginBottom:3}}>{lbl}</div><div style={{fontSize:12,color:"var(--muted)"}}>Control your {lbl.toLowerCase()}</div></div>
          <label className="toggle-wrap"><input type="checkbox" checked={prefs[k]} onChange={e=>setPrefs(p=>({...p,[k]:e.target.checked}))}/><span className="toggle-slider"/></label>
        </div>
      ))}
      {tab==="password"&&["Current password","New password","Confirm new password"].map(lbl=>(
        <FG key={lbl} label={lbl}><input className="input" type="password" placeholder="••••••••"/></FG>
      ))}
      {tab!=="preferences"&&<button className="btn btn-primary" style={{marginTop:8}} onClick={save}>{saved?<><Check size={13}/>Saved!</>:"Save Changes"}</button>}
    </div>
  );
}

// ─── Activity ─────────────────────────────────────────────────────────────────

function Activity_({user,activity,isAdmin}) {
  const [filterUser,setFilterUser]=useState("");
  const [filterEvent,setFilterEvent]=useState("");
  const logs=(isAdmin?activity:activity.filter(a=>a.userId===user.id)).filter(a=>{
    if(filterUser&&!a.user.includes(filterUser)) return false;
    if(filterEvent&&a.event!==filterEvent) return false;
    return true;
  });
  const events=[...new Set(activity.map(a=>a.event))];
  return (
    <div className="fade-in">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <div><h2 className="font-display" style={{fontSize:26,marginBottom:4}}>{isAdmin?"All Activity":"Activity Log"}</h2><p style={{color:"var(--muted)",fontSize:14}}>{logs.length} events</p></div>
        <div style={{display:"flex",gap:8}}>
          {isAdmin&&<input className="input" placeholder="Filter by user…" value={filterUser} onChange={e=>setFilterUser(e.target.value)} style={{width:180}}/>}
          <select className="input" style={{width:160}} value={filterEvent} onChange={e=>setFilterEvent(e.target.value)}>
            <option value="">All events</option>
            {events.map(e=><option key={e} value={e}>{e.replace(/_/g," ")}</option>)}
          </select>
        </div>
      </div>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr>{isAdmin&&<th>User</th>}<th>Event</th><th>Detail</th><th>IP</th><th>Time</th></tr></thead>
          <tbody>{logs.map(l=>(
            <tr key={l.id}>
              {isAdmin&&<td style={{fontWeight:600,fontSize:13}}>{l.user}</td>}
              <td><Bdg cls={eventBadge(l.event)}>{l.event.replace(/_/g," ")}</Bdg></td>
              <td style={{fontSize:13,color:"var(--muted)",maxWidth:260}}>{l.detail}</td>
              <td className="font-mono" style={{fontSize:12,color:"var(--muted)"}}>{l.ip}</td>
              <td style={{fontSize:12,color:"var(--muted)",whiteSpace:"nowrap"}}>{l.createdAt}</td>
            </tr>
          ))}</tbody>
        </table>
        {!logs.length&&<div style={{padding:32,textAlign:"center",color:"var(--muted)"}}>No events found.</div>}
      </div>
    </div>
  );
}

// ─── API Tokens ───────────────────────────────────────────────────────────────

function ApiTokens_() {
  const [tokens,setTokens]=useState(INIT_TOKENS);
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",scopes:[]});
  const [newTok,setNewTok]=useState(null);
  const [copied,setCopied]=useState(false);
  const SCOPES=["posts:read","posts:write","export","import","links"];

  const create=()=>{
    const t={id:`t${Date.now()}`,name:form.name,prefix:"bp_new_",scopes:form.scopes,createdAt:new Date().toISOString().slice(0,10),lastUsed:"—",revoked:false};
    setTokens(ts=>[...ts,t]);
    setNewTok(`bp_new_${Math.random().toString(36).slice(2,18)}`);
    setModal(false);setForm({name:"",scopes:[]});
  };
  const revoke=id=>setTokens(ts=>ts.map(t=>t.id===id?{...t,revoked:true}:t));
  const copyTok=()=>{navigator.clipboard?.writeText(newTok);setCopied(true);setTimeout(()=>setCopied(false),2000);};

  return (
    <div className="fade-in">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <div><h2 className="font-display" style={{fontSize:26,marginBottom:4}}>API Tokens</h2><p style={{color:"var(--muted)",fontSize:14}}>Programmatic access to your blog</p></div>
        <button className="btn btn-primary" onClick={()=>setModal(true)}><Plus size={14}/>Create Token</button>
      </div>
      {newTok&&<div className="card" style={{marginBottom:20,borderColor:"rgba(82,201,139,.3)",background:"rgba(82,201,139,.04)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><Check size={15} style={{color:"var(--success)"}}/><span style={{fontWeight:700,color:"var(--success)"}}>Token created — copy it now, you won't see it again</span></div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <code className="font-mono" style={{fontSize:13,background:"var(--card2)",padding:"7px 12px",borderRadius:6,flex:1}}>{newTok}</code>
          <button className="btn btn-ghost btn-sm" onClick={copyTok}>{copied?<Check size={13}/>:<Copy size={13}/>}</button>
          <button className="btn btn-ghost btn-sm" onClick={()=>setNewTok(null)}><X size={13}/></button>
        </div>
      </div>}
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr><th>Name</th><th>Prefix</th><th>Scopes</th><th>Last Used</th><th>Status</th><th></th></tr></thead>
          <tbody>{tokens.map(t=>(
            <tr key={t.id} style={{opacity:t.revoked?.5:1}}>
              <td style={{fontWeight:600}}>{t.name}</td>
              <td><code className="font-mono" style={{fontSize:12,color:"var(--muted)"}}>{t.prefix}****</code></td>
              <td><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{t.scopes.map(s=><Bdg key={s} cls={scopeClass[s]||"bg"}>{s}</Bdg>)}</div></td>
              <td style={{fontSize:13,color:"var(--muted)"}}>{t.lastUsed}</td>
              <td><Bdg cls={t.revoked?"br":"bg2"}>{t.revoked?"revoked":"active"}</Bdg></td>
              <td>{!t.revoked&&<button className="btn btn-danger btn-sm" onClick={()=>revoke(t.id)}>Revoke</button>}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {modal&&<Modal title="Create API Token" onClose={()=>setModal(false)}>
        <FG label="Token Name"><input className="input" placeholder="e.g. Mobile App" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></FG>
        <FG label="Scopes">
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {SCOPES.map(s=>{const on=form.scopes.includes(s);return(
              <label key={s} style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontSize:13,padding:"6px 12px",borderRadius:8,border:"1px solid var(--border)",background:on?"var(--accent-dim)":"transparent",color:on?"var(--accent)":"var(--muted)",transition:"all .15s"}}>
                <input type="checkbox" style={{display:"none"}} checked={on} onChange={e=>setForm(f=>({...f,scopes:e.target.checked?[...f.scopes,s]:f.scopes.filter(x=>x!==s)}))}/>{s}
              </label>
            );})}
          </div>
        </FG>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
          <button className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={create} disabled={!form.name||!form.scopes.length}>Create</button>
        </div>
      </Modal>}
    </div>
  );
}

// ─── Share Links ──────────────────────────────────────────────────────────────

function ShareLinks_({posts}) {
  const [links,setLinks]=useState(INIT_LINKS);
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({postId:"",expiresAt:""});
  const [copied,setCopied]=useState(null);

  const create=()=>{
    setLinks(ls=>[{id:`sl${Date.now()}`,postId:form.postId,postTitle:posts.find(p=>p.id===form.postId)?.title||"",token:`shr_${Math.random().toString(36).slice(2,11)}`,expiresAt:form.expiresAt,createdAt:new Date().toISOString().slice(0,10),views:0,revoked:false},...ls]);
    setModal(false);setForm({postId:"",expiresAt:""});
  };

  const copy=tok=>{navigator.clipboard?.writeText(`https://inkwell.example.com/share/${tok}`);setCopied(tok);setTimeout(()=>setCopied(null),2000);};

  const linkStatus=l=>{
    if(l.revoked) return {cls:"br",label:"revoked"};
    if(new Date(l.expiresAt)<new Date()) return {cls:"bg",label:"expired"};
    return {cls:"bg2",label:"active"};
  };

  return (
    <div className="fade-in">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <div><h2 className="font-display" style={{fontSize:26,marginBottom:4}}>Share Links</h2><p style={{color:"var(--muted)",fontSize:14}}>Temporary links — share private posts without requiring login</p></div>
        <button className="btn btn-primary" onClick={()=>setModal(true)}><Plus size={14}/>Create Link</button>
      </div>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr><th>Post</th><th>Token</th><th>Views</th><th>Expires</th><th>Status</th><th></th></tr></thead>
          <tbody>{links.map(l=>{const st=linkStatus(l);return(
            <tr key={l.id} style={{opacity:l.revoked?.5:1}}>
              <td style={{fontWeight:600,fontSize:13}}>{l.postTitle}</td>
              <td>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <code className="font-mono" style={{fontSize:12,color:"var(--muted)"}}>{l.token}</code>
                  {!l.revoked&&<button className="btn btn-ghost btn-sm" style={{padding:"2px 5px"}} onClick={()=>copy(l.token)}>{copied===l.token?<Check size={11} style={{color:"var(--success)"}}/>:<Copy size={11}/>}</button>}
                </div>
              </td>
              <td style={{color:"var(--muted)",fontSize:13}}>{l.views}</td>
              <td style={{color:"var(--muted)",fontSize:13}}>{l.expiresAt}</td>
              <td><Bdg cls={st.cls}>{st.label}</Bdg></td>
              <td>{!l.revoked&&<button className="btn btn-danger btn-sm" onClick={()=>setLinks(ls=>ls.map(x=>x.id===l.id?{...x,revoked:true}:x))}>Revoke</button>}</td>
            </tr>
          );})}
          </tbody>
        </table>
      </div>
      {modal&&<Modal title="Create Share Link" onClose={()=>setModal(false)}>
        <FG label="Post">
          <select className="input" value={form.postId} onChange={e=>setForm(f=>({...f,postId:e.target.value}))}>
            <option value="">Select a post…</option>
            {posts.map(p=><option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
        </FG>
        <FG label="Expires At" hint="Link auto-expires after this date">
          <input className="input" type="date" value={form.expiresAt} onChange={e=>setForm(f=>({...f,expiresAt:e.target.value}))}/>
        </FG>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
          <button className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={create} disabled={!form.postId||!form.expiresAt}>Create Link</button>
        </div>
      </Modal>}
    </div>
  );
}

// ─── Import / Export ──────────────────────────────────────────────────────────

function ImportExport_({posts,setPosts,user}) {
  const [tab,setTab]=useState("export");
  const [fmt_,setFmt]=useState("json");
  const [dateFrom,setDateFrom]=useState("");
  const [dateTo,setDateTo]=useState("");
  const [tagFilter,setTagFilter]=useState("");
  const [importText,setImportText]=useState("");
  const [result,setResult]=useState(null);
  const [importing,setImporting]=useState(false);

  const doExport=()=>{
    let data=posts;
    if(dateFrom) data=data.filter(p=>p.createdAt>=dateFrom);
    if(dateTo) data=data.filter(p=>p.createdAt<=dateTo);
    if(tagFilter){const ts=tagFilter.split(",").map(t=>t.trim());data=data.filter(p=>ts.some(t=>p.tags.includes(t)));}
    let blob,name;
    if(fmt_==="json"){blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});name="posts.json";}
    else{const csv=["id,title,author,tags,visibility,createdAt",...data.map(p=>`${p.id},"${p.title}","${p.author}","${p.tags.join(";")}",${p.visibility},${p.createdAt}`)].join("\n");blob=new Blob([csv],{type:"text/csv"});name="posts.csv";}
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();
  };

  const doImport=()=>{
    setImporting(true);setResult(null);
    setTimeout(()=>{
      try{
        const arr=JSON.parse(importText);
        const items=(Array.isArray(arr)?arr:[arr]).map((p,i)=>({id:`imp_${Date.now()}_${i}`,title:p.title||"Untitled",content:p.content||"",tags:p.tags||[],visibility:p.visibility||"private",authorId:user.id,author:p.author||user.username,coverImageUrl:p.coverImageUrl||"",createdAt:p.createdAt||new Date().toISOString().slice(0,10),updatedAt:new Date().toISOString().slice(0,10),views:0,slug:(p.title||"untitled").toLowerCase().replace(/\s+/g,"-")}));
        setPosts(ps=>[...items,...ps]);setResult({ok:true,n:items.length});
      } catch{setResult({ok:false,err:"Invalid JSON. Check the format and try again."});}
      setImporting(false);
    },1100);
  };

  return (
    <div className="fade-in" style={{maxWidth:640}}>
      <h2 className="font-display" style={{fontSize:26,marginBottom:24}}>Import / Export</h2>
      <div style={{display:"flex",gap:4,borderBottom:"1px solid var(--border)",marginBottom:28}}>
        {["export","import"].map(t=><button key={t} className="tab-btn" style={{color:tab===t?"var(--accent)":"var(--muted)",borderBottomColor:tab===t?"var(--accent)":"transparent"}} onClick={()=>setTab(t)}>{t}</button>)}
      </div>

      {tab==="export"&&<>
        <FG label="Format">
          <div style={{display:"flex",gap:10}}>
            {["json","csv"].map(f=><label key={f} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",padding:"8px 18px",borderRadius:8,border:"1px solid var(--border)",background:fmt_===f?"var(--accent-dim)":"transparent",color:fmt_===f?"var(--accent)":"var(--muted)",fontWeight:600,fontSize:14,transition:"all .15s"}}>
              <input type="radio" name="ef" style={{display:"none"}} checked={fmt_===f} onChange={()=>setFmt(f)}/>{f.toUpperCase()}
            </label>)}
          </div>
        </FG>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FG label="From"><input className="input" type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)}/></FG>
          <FG label="To"><input className="input" type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)}/></FG>
        </div>
        <FG label="Filter tags" hint="Leave blank to export all"><input className="input" placeholder="nextjs, react" value={tagFilter} onChange={e=>setTagFilter(e.target.value)}/></FG>
        <button className="btn btn-primary" onClick={doExport}><Download size={14}/>Export {posts.length} Posts</button>
      </>}

      {tab==="import"&&<>
        <FG label="Paste JSON" hint="Accepts arrays or single objects. Legacy fields (original author, timestamps, legacy IDs) are preserved.">
          <textarea className="input font-mono" rows={10} style={{resize:"vertical",fontSize:12}} placeholder={'[{"title":"My Post","content":"<p>Hello</p>","tags":["blog"],"visibility":"public"}]'} value={importText} onChange={e=>setImportText(e.target.value)}/>
        </FG>
        {result&&<div className="card" style={{marginBottom:16,borderColor:result.ok?"rgba(82,201,139,.3)":"rgba(224,82,82,.3)",background:result.ok?"rgba(82,201,139,.05)":"rgba(224,82,82,.05)"}}>
          {result.ok?<><Check size={14} style={{color:"var(--success)",marginRight:8}}/><span style={{color:"var(--success)",fontWeight:700}}>Imported {result.n} post(s) successfully.</span></>:<><AlertCircle size={14} style={{color:"var(--danger)",marginRight:8}}/><span style={{color:"var(--danger)",fontWeight:700}}>{result.err}</span></>}
        </div>}
        <button className="btn btn-primary" onClick={doImport} disabled={!importText||importing}>
          {importing?<><RefreshCw size={14} className="spin"/>Importing…</>:<><Upload size={14}/>Import Posts</>}
        </button>
      </>}
    </div>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────

function AdminDash_({posts,users}) {
  const stats=[
    {label:"Total Posts",  val:posts.length,                                             sub:`${posts.filter(p=>p.visibility==="public").length} public`, icon:FileText, c:"var(--accent)"},
    {label:"Users",        val:users.length,                                             sub:`${users.filter(u=>u.role==="admin").length} admins`,        icon:Users,    c:"var(--info)"},
    {label:"Total Views",  val:posts.reduce((s,p)=>s+p.views,0).toLocaleString(),        sub:"all time",                                                  icon:Eye,      c:"var(--success)"},
    {label:"Private Posts",val:posts.filter(p=>p.visibility!=="public").length,          sub:"hidden from public",                                        icon:Lock,     c:"var(--danger)"},
  ];
  return (
    <div className="fade-in">
      <h2 className="font-display" style={{fontSize:26,marginBottom:24}}>Admin Dashboard</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:14,marginBottom:28}}>
        {stats.map(s=><div key={s.label} className="card">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <span style={{fontSize:11,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>{s.label}</span>
            <s.icon size={15} style={{color:s.c,opacity:.7}}/>
          </div>
          <div className="font-display" style={{fontSize:30,fontWeight:600,color:s.c}}>{s.val}</div>
          <div style={{fontSize:12,color:"var(--muted)",marginTop:4}}>{s.sub}</div>
        </div>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div className="card">
          <h3 style={{fontSize:15,fontWeight:700,marginBottom:16}}>Top Posts by Views</h3>
          {[...posts].sort((a,b)=>b.views-a.views).slice(0,5).map((p,i)=>(
            <div key={p.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:i<4?"1px solid var(--border)":"none"}}>
              <span style={{width:20,fontSize:12,color:"var(--muted)",fontWeight:700}}>{i+1}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.title}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>{p.author}</div>
              </div>
              <span style={{fontSize:13,fontWeight:700,color:"var(--accent)"}}>{p.views}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 style={{fontSize:15,fontWeight:700,marginBottom:16}}>Users</h3>
          {users.map((u,i)=>(
            <div key={u.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:i<users.length-1?"1px solid var(--border)":"none"}}>
              <Av url={u.avatarUrl} name={u.username} size={28}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600}}>{u.username}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>{u.email}</div>
              </div>
              <Bdg cls={u.role==="admin"?"ba":u.role==="moderator"?"bb":"bg"}>{u.role}</Bdg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Admin Posts ──────────────────────────────────────────────────────────────

function AdminPosts_({posts,setPosts}) {
  const [filt,setFilt]=useState("all");
  const shown=filt==="all"?posts:posts.filter(p=>p.visibility===filt);
  return (
    <div className="fade-in">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <h2 className="font-display" style={{fontSize:26}}>All Posts</h2>
        <div style={{display:"flex",gap:6}}>
          {["all","public","private"].map(f=><button key={f} className="btn btn-ghost btn-sm" style={filt===f?{color:"var(--accent)",borderColor:"rgba(201,162,39,.4)"}:{}} onClick={()=>setFilt(f)}>{f}</button>)}
        </div>
      </div>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr><th>Title</th><th>Author</th><th>Tags</th><th>Visibility</th><th>Views</th><th>Actions</th></tr></thead>
          <tbody>{shown.map(p=>(
            <tr key={p.id}>
              <td style={{fontWeight:600,maxWidth:220}}>{p.title}</td>
              <td style={{fontSize:13,color:"var(--muted)"}}>{p.author}</td>
              <td><div style={{display:"flex",gap:4}}>{p.tags.slice(0,2).map(t=><Bdg key={t} cls="bg">{t}</Bdg>)}</div></td>
              <td><Bdg cls={p.visibility==="public"?"bg2":"br"}>{p.visibility}</Bdg></td>
              <td style={{color:"var(--muted)"}}>{p.views}</td>
              <td>
                {p.visibility==="public"
                  ?<button className="btn btn-ghost btn-sm" onClick={()=>setPosts(ps=>ps.map(x=>x.id===p.id?{...x,visibility:"private_by_admin"}:x))}><EyeOff size={12}/>Hide</button>
                  :<button className="btn btn-ghost btn-sm" onClick={()=>setPosts(ps=>ps.map(x=>x.id===p.id?{...x,visibility:"public"}:x))}><Eye size={12}/>Publish</button>}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Admin Users ──────────────────────────────────────────────────────────────

function AdminUsers_({users,setUsers}) {
  const [modal,setModal]=useState(null);
  const [role,setRole]=useState("");
  const promote=()=>{setUsers(us=>us.map(u=>u.id===modal.id?{...u,role}:u));setModal(null);};
  return (
    <div className="fade-in">
      <h2 className="font-display" style={{fontSize:26,marginBottom:24}}>Users</h2>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
          <tbody>{users.map(u=>(
            <tr key={u.id}>
              <td><div style={{display:"flex",alignItems:"center",gap:10}}><Av url={u.avatarUrl} name={u.username} size={28}/><span style={{fontWeight:600}}>{u.username}</span></div></td>
              <td style={{fontSize:13,color:"var(--muted)"}}>{u.email}</td>
              <td><Bdg cls={u.role==="admin"?"ba":u.role==="moderator"?"bb":"bg"}>{u.role}</Bdg></td>
              <td style={{fontSize:13,color:"var(--muted)"}}>{fmt(u.joinedAt)}</td>
              <td><button className="btn btn-ghost btn-sm" onClick={()=>{setModal(u);setRole(u.role);}}>Change Role</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {modal&&<Modal title={`Change Role — ${modal.username}`} onClose={()=>setModal(null)}>
        <FG label="New Role">
          <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="user">user</option>
            <option value="moderator">moderator</option>
            <option value="admin">admin</option>
          </select>
        </FG>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
          <button className="btn btn-ghost" onClick={()=>setModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={promote}>Save</button>
        </div>
      </Modal>}
    </div>
  );
}

// ─── Auth Pages ───────────────────────────────────────────────────────────────

function Login_({onLogin,setPage}) {
  const [form,setForm]=useState({email:"",password:"",remember:false});
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));

  const submit=()=>{
    setLoading(true);setErr("");
    setTimeout(()=>{
      const u=USERS.find(u=>u.email===form.email);
      if(u&&form.password==="password"){onLogin(u);}
      else{setErr("Invalid email or password.");setLoading(false);}
    },800);
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:20}}>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div className="font-display" style={{fontSize:30,fontWeight:600,marginBottom:8}}>✦ <span style={{color:"var(--accent)"}}>Inkwell</span></div>
          <p style={{color:"var(--muted)",fontSize:15}}>Sign in to your account</p>
        </div>
        <div className="card">
          {err&&<div style={{background:"rgba(224,82,82,.1)",border:"1px solid rgba(224,82,82,.3)",borderRadius:8,padding:"10px 14px",marginBottom:16,fontSize:13,color:"var(--danger)",display:"flex",gap:8,alignItems:"center"}}><AlertCircle size={14}/>{err}</div>}
          <FG label="Email"><input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={f("email")} onKeyDown={e=>e.key==="Enter"&&submit()}/></FG>
          <FG label="Password"><input className="input" type="password" placeholder="••••••••" value={form.password} onChange={f("password")} onKeyDown={e=>e.key==="Enter"&&submit()}/></FG>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
            <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13,color:"var(--muted)"}}>
              <input type="checkbox" checked={form.remember} onChange={e=>setForm(p=>({...p,remember:e.target.checked}))}/>Remember me (30 days)
            </label>
            <span style={{fontSize:13,color:"var(--accent)",cursor:"pointer"}} onClick={()=>setPage("forgot")}>Forgot password?</span>
          </div>
          <button className="btn btn-primary" style={{width:"100%"}} onClick={submit} disabled={loading}>
            {loading?<><RefreshCw size={14} className="spin"/>Signing in…</>:"Sign In"}
          </button>
          <p style={{textAlign:"center",marginTop:16,fontSize:13,color:"var(--muted)"}}>No account? <span style={{color:"var(--accent)",cursor:"pointer"}} onClick={()=>setPage("register")}>Register</span></p>
          <div style={{marginTop:16,padding:"12px 14px",background:"var(--card2)",borderRadius:8,fontSize:12,color:"var(--muted)"}}>
            <div style={{fontWeight:700,marginBottom:6}}>Demo credentials (password: <code>password</code>)</div>
            <div>Admin: elara@example.com</div>
            <div>Mod: niko@example.com</div>
            <div>User: sarai@example.com</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Register_({setPage,onLogin}) {
  const [form,setForm]=useState({username:"",email:"",password:"",confirm:""});
  const [errs,setErrs]=useState({});
  const [loading,setLoading]=useState(false);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));

  const submit=()=>{
    const e={};
    if(!form.username) e.username="Required";
    if(!form.email.includes("@")) e.email="Invalid email";
    if(form.password.length<8) e.password="Min 8 characters";
    if(form.password!==form.confirm) e.confirm="Passwords don't match";
    if(Object.keys(e).length){setErrs(e);return;}
    setLoading(true);
    setTimeout(()=>{
      onLogin({id:`u${Date.now()}`,username:form.username,email:form.email,role:"user",bio:"",avatarUrl:`https://api.dicebear.com/7.x/notionists/svg?seed=${form.username}`,joinedAt:new Date().toISOString().slice(0,10)});
    },900);
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:20}}>
      <div style={{width:"100%",maxWidth:420}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div className="font-display" style={{fontSize:30,fontWeight:600,marginBottom:8}}>✦ <span style={{color:"var(--accent)"}}>Inkwell</span></div>
          <p style={{color:"var(--muted)",fontSize:15}}>Create your account</p>
        </div>
        <div className="card">
          {[["Username","username","text","your_handle"],["Email","email","email","you@example.com"],["Password","password","password","Min 8 characters"],["Confirm Password","confirm","password","Repeat password"]].map(([lbl,k,t,ph])=>(
            <FG key={k} label={lbl}>
              <input className="input" type={t} placeholder={ph} value={form[k]} onChange={f(k)} style={errs[k]?{borderColor:"var(--danger)"}:{}}/>
              {errs[k]&&<span style={{fontSize:12,color:"var(--danger)"}}>{errs[k]}</span>}
            </FG>
          ))}
          <button className="btn btn-primary" style={{width:"100%",marginTop:4}} onClick={submit} disabled={loading}>
            {loading?<><RefreshCw size={14} className="spin"/>Creating…</>:"Create Account"}
          </button>
          <p style={{textAlign:"center",marginTop:16,fontSize:13,color:"var(--muted)"}}>Have an account? <span style={{color:"var(--accent)",cursor:"pointer"}} onClick={()=>setPage("login")}>Sign in</span></p>
        </div>
      </div>
    </div>
  );
}

function Forgot_({setPage}) {
  const [email,setEmail]=useState("");
  const [sent,setSent]=useState(false);
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:20}}>
      <div style={{width:"100%",maxWidth:380}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div className="font-display" style={{fontSize:30,fontWeight:600,marginBottom:8}}>✦ <span style={{color:"var(--accent)"}}>Inkwell</span></div>
          <p style={{color:"var(--muted)",fontSize:15}}>Reset your password</p>
        </div>
        <div className="card">
          {sent?<div style={{textAlign:"center",padding:"12px 0"}}>
            <Check size={32} style={{color:"var(--success)",marginBottom:12}}/>
            <p style={{fontWeight:700,marginBottom:8}}>Email sent!</p>
            <p style={{color:"var(--muted)",fontSize:14,marginBottom:20}}>Check your inbox for reset instructions.</p>
            <button className="btn btn-ghost" onClick={()=>setPage("login")}>Back to login</button>
          </div>:<>
            <FG label="Email Address"><input className="input" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></FG>
            <button className="btn btn-primary" style={{width:"100%"}} onClick={()=>setSent(true)} disabled={!email}>Send Reset Email</button>
            <button className="btn btn-ghost" style={{width:"100%",marginTop:8}} onClick={()=>setPage("login")}>Back to login</button>
          </>}
        </div>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page,setPage]=useState("login");
  const [user,setUser]=useState(null);
  const [posts,setPosts]=useState(INIT_POSTS);
  const [users,setUsers]=useState(USERS);
  const [selectedPost,setSelectedPost]=useState(null);
  const [editPost,setEditPost]=useState(null);

  useEffect(()=>{
    const el=document.createElement("style");
    el.textContent=STYLE;
    document.head.appendChild(el);
    return()=>document.head.removeChild(el);
  },[]);

  const login=u=>{setUser(u);setPage("home");};
  const logout=()=>{setUser(null);setPage("login");};
  const startEdit=p=>{setEditPost(p);setPage("edit-post");};

  // Auth flow
  if(!user){
    if(page==="register") return <Register_ setPage={setPage} onLogin={login}/>;
    if(page==="forgot") return <Forgot_ setPage={setPage}/>;
    return <Login_ onLogin={login} setPage={setPage}/>;
  }

  const renderPage=()=>{
    switch(page){
      case "home":         return <Home_ user={user} posts={posts} setPage={setPage} setPost={setSelectedPost}/>;
      case "post-view":    return <PostView_ post={selectedPost} user={user} setPage={setPage} onEdit={startEdit}/>;
      case "my-posts":     return <MyPosts_ user={user} posts={posts} setPosts={setPosts} setPage={setPage} setEditPost={startEdit}/>;
      case "new-post":     return <Editor_ user={user} posts={posts} setPosts={setPosts} editPost={null} setPage={setPage} setEditPost={setEditPost}/>;
      case "edit-post":    return <Editor_ user={user} posts={posts} setPosts={setPosts} editPost={editPost} setPage={setPage} setEditPost={setEditPost}/>;
      case "settings":     return <Settings_ user={user} setUser={setUser}/>;
      case "activity":     return <Activity_ user={user} activity={INIT_ACTIVITY} isAdmin={false}/>;
      case "api-tokens":   return <ApiTokens_/>;
      case "share-links":  return <ShareLinks_ posts={posts}/>;
      case "import-export":return <ImportExport_ posts={posts} setPosts={setPosts} user={user}/>;
      case "admin":        return <AdminDash_ posts={posts} users={users}/>;
      case "admin-posts":  return <AdminPosts_ posts={posts} setPosts={setPosts}/>;
      case "admin-users":  return <AdminUsers_ users={users} setUsers={setUsers}/>;
      case "admin-activity":return <Activity_ user={user} activity={INIT_ACTIVITY} isAdmin={true}/>;
      default:             return <Home_ user={user} posts={posts} setPage={setPage} setPost={setSelectedPost}/>;
    }
  };

  return (
    <div style={{display:"flex",minHeight:"100vh",background:"var(--bg)"}}>
      <Sidebar page={page} setPage={setPage} user={user} onLogout={logout}/>
      <main style={{marginLeft:220,flex:1,padding:"32px 36px",minHeight:"100vh",overflowX:"hidden"}}>
        {renderPage()}
      </main>
    </div>
  );
}
