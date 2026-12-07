'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {createSupabaseBrowserClient} from '@/lib/supabase';
export default function ProfilePage(){
 const [email,setEmail]=useState(''); const [state,setState]=useState('正在检查登录状态…');
 useEffect(()=>{try{const s=createSupabaseBrowserClient();s.auth.getUser().then(({data,error})=>{if(error||!data.user){setState('尚未登录，请先登录或注册。');return;}setEmail(data.user.email||'');setState('账号已登录');});}catch(e){setState(e instanceof Error?e.message:'配置尚未完成');}},[]);
 async function logout(){try{const s=createSupabaseBrowserClient();await s.auth.signOut();location.href='/';}catch(e){setState(e instanceof Error?e.message:'退出失败');}}
 return <main className="detail-page"><header className="detail-top"><Link href="/" className="back-link">‹ 返回首页</Link><span>个人中心</span></header><section className="detail-card"><div className="detail-kicker">MY ACCOUNT</div><h1>个人中心</h1><p>{state}</p>{email&&<div className="version-list"><div><b>登录邮箱</b><small>{email}</small></div><div><b>学习记录</b><small>数据库接入后将在这里显示学习历史和使用统计</small></div></div>}<div className="module-form" style={{marginTop:24}}><Link href="/auth" className="primary-link">登录 / 注册</Link><button onClick={logout}>退出登录</button></div></section></main>;
}
