'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useParams } from 'next/navigation';

const modules: Record<string,{title:string;desc:string;action:string;placeholder:string;kind:string}> = {
 latest:{title:'最新版',desc:'平台最新动态、功能上线信息和 AI 学习能力更新。',action:'订阅更新提醒',placeholder:'填写邮箱（演示版暂不发送邮件）',kind:'input'},
 beta:{title:'体验服申请资格',desc:'申请体验新功能。请填写你的学习方向和希望体验的功能。',action:'提交体验申请',placeholder:'例如：英语学习、编程入门、AI知识问答',kind:'input'},
 safety:{title:'黑刀检测',desc:'安全检测入口：可粘贴可疑链接或文本，获取基础风险提示。演示版不会执行文件或访问链接。',action:'检测内容',placeholder:'粘贴需要检查的链接或文本',kind:'textarea'},
 versions:{title:'版本中心',desc:'查看平台版本更新记录。',action:'刷新版本记录',placeholder:'',kind:'versions'},
 resources:{title:'资料中心',desc:'个人学习资料入口。可先登记资料名称，后续版本将接入真实文件上传与知识库。',action:'添加资料',placeholder:'输入资料名称或学习主题',kind:'input'},
 security:{title:'安全反外挂站',desc:'账号安全中心：请使用强密码，不要分享验证码，不要把 API 密钥放在浏览器端。',action:'我已了解',placeholder:'',kind:'security'},
 video:{title:'视频巡查',desc:'课程视频与学习回放入口。当前版本先提供课程目录示例。',action:'标记已学习',placeholder:'',kind:'video'},
 redeem:{title:'CDkey',desc:'输入兑换码，兑换课程或学习权益。当前为交互演示，不会真实发放权益。',action:'兑换',placeholder:'请输入兑换码',kind:'input'},
 challenge:{title:'授权赛',desc:'知识挑战入口。选择主题后生成一组练习题，后续可接入成绩记录与排行榜。',action:'开始挑战',placeholder:'输入挑战主题，例如：人工智能基础',kind:'input'},
 oasis:{title:'绿洲启元',desc:'AI 学习创作空间：把一个想法整理成课程、项目或知识卡片。',action:'创建项目',placeholder:'描述你想制作的学习项目',kind:'textarea'},
 search:{title:'搜索',desc:'搜索课程、知识点与资料。当前版本提供本地演示搜索入口。',action:'搜索',placeholder:'输入关键词',kind:'input'},
 stories:{title:'故事站',desc:'用案例故事理解知识。你可以输入主题，生成适合初学者的情境故事。',action:'生成故事',placeholder:'输入故事主题，例如：第一次学习编程',kind:'textarea'}
};
export default function ModulePage() {
 const params=useParams<{slug:string}>();
 const data=modules[params.slug];
 const [value,setValue]=useState('');
 const [result,setResult]=useState('');
 if(!data) return <main className="detail-page"><h1>页面不存在</h1><Link href="/">返回首页</Link></main>;
 function submit(e:React.FormEvent){e.preventDefault();setResult(value.trim()?`已收到：「${value.trim()}」。这是交互演示页面，数据暂未保存到服务器。`:'请先填写内容。');}
 return <main className="detail-page">
  <header className="detail-top"><Link href="/" className="back-link">‹ 返回首页</Link><span>和平精英 · AI智能学习平台</span></header>
  <section className="detail-card">
   <div className="detail-kicker">功能中心</div><h1>{data.title}</h1><p>{data.desc}</p>
   {data.kind==='versions' ? <div className="version-list"><div><b>V1.0 · 交互体验版</b><small>首页导航、12 个功能入口与独立页面</small></div><div><b>下一阶段</b><small>用户注册登录、数据库、AI 模型接入与管理后台</small></div></div> :
    data.kind==='security' ? <ul className="security-list"><li>开启账号强密码与双重验证（如服务支持）</li><li>不要向任何人透露登录验证码</li><li>仅在服务端保存模型 API 密钥</li></ul> :
    data.kind==='video' ? <div className="version-list"><div><b>AI 学习入门</b><small>课程目录 · 即将接入视频内容</small></div><div><b>高效学习方法</b><small>课程目录 · 即将接入视频内容</small></div></div> :
    <form className="module-form" onSubmit={submit}>{data.kind==='textarea'?<textarea value={value} onChange={e=>setValue(e.target.value)} placeholder={data.placeholder} rows={5}/>:<input value={value} onChange={e=>setValue(e.target.value)} placeholder={data.placeholder}/>}<button>{data.action}</button></form>}
   {result&&<div className="module-result">{result}</div>}
  </section>
  <footer className="detail-footer"><Link href="/">首页</Link><Link href="/admin">管理后台</Link></footer>
 </main>;
}
