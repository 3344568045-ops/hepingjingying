import Link from 'next/link';
import SolidIcon from '@/components/SolidIcon';

const items = [
 {icon:'ai', title:'最新版', slug:'latest', desc:'查看平台最新学习功能、AI 模型和更新公告。', action:'查看最新更新'},
 {icon:'study', title:'体验服申请资格', slug:'beta', desc:'申请体验新功能，提交学习目标并加入内测体验。', action:'申请体验资格'},
 {icon:'book', title:'黑刀检测', slug:'safety', desc:'检查学习内容中的风险链接、可疑文件和不安全提示。', action:'开始安全检测'},
 {icon:'rank', title:'版本中心', slug:'versions', desc:'查看平台版本记录、功能变化和更新说明。', action:'查看版本记录'},
 {icon:'files', title:'资料中心', slug:'resources', desc:'整理、上传和查阅学习资料，逐步建立个人知识库。', action:'进入资料中心'},
 {icon:'settings', title:'安全反外挂站', slug:'security', desc:'了解账号安全、隐私保护和平台使用规范。', action:'查看安全指南'},
 {icon:'video', title:'视频巡查', slug:'video', desc:'浏览课程视频、学习回放和重点知识讲解。', action:'浏览课程'},
 {icon:'key', title:'CDkey', slug:'redeem', desc:'兑换课程权益或学习资源兑换码。', action:'输入兑换码'},
 {icon:'quiz', title:'授权赛', slug:'challenge', desc:'参加知识挑战与阶段测验，检验学习成果。', action:'参加挑战'},
 {icon:'plan', title:'绿洲启元', slug:'oasis', desc:'通过 AI 创作工具，把知识点变成学习项目。', action:'开始创作'},
 {icon:'search', title:'搜索', slug:'search', desc:'搜索课程、知识点和学习资料。', action:'搜索知识'},
 {icon:'story', title:'故事站', slug:'stories', desc:'阅读案例故事，用情境化方式理解知识。', action:'阅读故事'}
];

export default function Home() {
 return <main className="portal">
  <header className="banner">
   <div className="banner-mark">和</div>
   <div className="banner-copy"><b>和平精英</b><span>AI智能学习 · 探索知识的世界</span></div>
   <span className="banner-tag">AI 学习</span>
  </header>
  <div className="announcement">平台公告｜欢迎来到和平精英 AI 智能学习平台，点击下方图标进入对应功能</div>
  <section className="portal-grid" aria-label="功能导航">
   {items.map(item=><Link className="portal-item" key={item.slug} href={`/${item.slug}`}>
    <SolidIcon name={item.icon} size={57}/><span>{item.title}</span>
   </Link>)}
  </section>
  <div className="collapse"><span>⌃</span> 收起</div>
  <footer className="portal-footer"><Link href="/auth">注册 / 登录</Link><Link href="/profile">个人中心</Link><Link href="/admin">管理后台</Link><span>和平精英 · AI智能学习平台</span></footer>
 </main>;
}
