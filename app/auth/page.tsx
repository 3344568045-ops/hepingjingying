'use client';
import Link from 'next/link';
import { useState } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase';

export default function AuthPage() {
 const [mode,setMode]=useState<'login'|'signup'>('signup');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 async function submit(e:React.FormEvent){
  e.preventDefault(); setBusy(true); setMessage('');
  try {
   const supabase=createSupabaseBrowserClient();
   const result=mode==='signup'
    ? await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+'/profile'}})
    : await supabase.auth.signInWithPassword({email,password});
   if(result.error) throw result.error;
   setMessage(mode==='signup'?'注册请求已提交。请检查邮箱并按提示完成验证。':'登录成功，请进入个人中心。');
   if(mode==='login') window.location.href='/profile';
  } catch(err) { setMessage(err instanceof Error?err.message:'操作失败，请检查配置后重试。'); }
  finally {setBusy(false);}
 }
 return <main className="detail-page"><header className="detail-top"><Link href="/" className="back-link">‹ 返回首页</Link><span>和平精英 · 账号中心</span></header>
 <section className="detail-card auth-card"><div className="detail-kicker">ACCOUNT</div><h1>{mode==='signup'?'创建学习账号':'欢迎回来'}</h1><p>注册后可保存学习记录、管理个人资料并使用 AI 学习助手。</p>
 <div className="auth-tabs"><button className={mode==='signup'?'active':''} onClick={()=>setMode('signup')}>注册</button><button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>登录</button></div>
 <form className="module-form" onSubmit={submit}><label>邮箱地址<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></label><label>密码<input type="password" autoComplete={mode==='signup'?'new-password':'current-password'} minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="至少 8 位"/></label><button disabled={busy}>{busy?'处理中…':mode==='signup'?'注册账号':'登录账号'}</button></form>
 {message&&<div className="module-result">{message}</div>}<small className="muted">正式启用前，需要管理员配置 Supabase 项目和邮箱验证设置。请勿在聊天中发送密码或密钥。</small></section></main>;
}
