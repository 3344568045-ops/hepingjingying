'use client';
import { useState } from 'react';
const menu = ['总览仪表盘','用户管理','AI 模型配置','知识库管理','课程管理','题库管理','使用量统计','系统设置'];
export default function Admin() {
 const [active,setActive]=useState(menu[0]);
 return <main className="shell">
  <aside className="sidebar"><a className="brand" href="/"><span className="brand-icon">知</span><span>和平精英</span></a><div className="nav-label">管理中心</div>
  {menu.map((m,i)=><button key={m} className={'nav '+(active===m?'active':'')} onClick={()=>setActive(m)}>{['▦','♙','✦','▧','▤','☷','◴','⚙'][i]}　{m}</button>)}
  <div className="side-bottom"><div className="avatar">管</div><div><b>平台管理员</b><small>演示界面</small></div></div></aside>
  <section className="main"><header className="topbar"><span>管理中心 / {active}</span><a className="admin-link" href="/">返回学习端 ↗</a></header>
  <div className="content"><div className="section-head"><div><div className="eyebrow">ADMIN CONSOLE</div><h1>{active}</h1><p>管理平台内容与运行情况</p></div><span className="pill">原型数据 · 非真实统计</span></div>
  <div className="stats"><div className="stat"><small>注册用户</small><strong>—</strong><span>接入用户数据库后显示</span></div><div className="stat"><small>今日 AI 对话</small><strong>—</strong><span>接入调用日志后显示</span></div><div className="stat"><small>知识库文档</small><strong>—</strong><span>接入文件存储后显示</span></div><div className="stat"><small>模型状态</small><strong className="pending">待配置</strong><span>尚未连接模型服务</span></div></div>
  <div className="panel"><h2>{active==='总览仪表盘'?'平台概览':active}</h2><p>{active==='AI 模型配置'?'下一步将支持配置 OpenAI API Key、模型名称、调用额度与启停状态。API Key 仅保存在服务端。':`这里是「${active}」模块的第一版布局。正式接入数据库与管理员权限后，将提供真实的数据查询和增删改查操作。`}</p>
  <div className="placeholder"><span>✦</span><b>模块待接入</b><small>当前为可预览的前端原型，不会伪造或保存真实业务数据。</small></div></div>
  <footer>和平精英 管理后台 <span>安全提示：上线前必须启用身份认证与角色权限控制</span></footer></div></section>
 </main>;
}
