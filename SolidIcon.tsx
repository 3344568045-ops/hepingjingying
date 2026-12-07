import React from 'react';

const paths: Record<string, React.ReactNode> = {
  ai: <><path d="M32 5 38 18 51 24 38 30 32 43 26 30 13 24 26 18Z"/><path d="M49 39 53 47 61 51 53 55 49 63 45 55 37 51 45 47Z"/><circle cx="17" cy="49" r="6"/></>,
  study: <><path d="M32 7 5 22 32 37 59 22Z"/><path d="M13 30v14c11 9 27 9 38 0V30L32 43Z"/><path d="M56 24v18h4V22Z"/></>,
  book: <><path d="M7 14c9-5 17-4 25 2v39c-8-6-16-7-25-2z"/><path d="M57 14c-9-5-17-4-25 2v39c8-6 16-7 25-2z"/><path d="M12 23c5-2 10-1 15 2v4c-5-3-10-4-15-2zM37 25c5-3 10-4 15-2v4c-5-2-10-1-15 2z"/></>,
  files: <><path d="M12 7h27l13 13v37H12z"/><path d="M39 7v14h13" fill="#fff"/><path d="M19 31h26v4H19zM19 40h26v4H19zM19 49h18v4H19z"/></>,
  quiz: <><path d="M11 8h42v48H11z"/><path d="M20 20h24v4H20zM20 30h16v4H20zM20 40h5v5h-5zM30 41h14v4H30z"/></>,
  video: <><path d="M8 13h36v39H8z"/><path d="m44 25 13-8v31l-13-8z"/><path d="m22 23 15 9-15 9z" fill="#fff"/></>,
  report: <><path d="M9 54V32h10v22zM27 54V20h10v34zM45 54V8h10v46z"/><path d="M7 58h52v4H7z"/></>,
  plan: <><path d="M14 8h36v50H14z"/><path d="M22 4h4v10h-4zM38 4h4v10h-4z"/><path d="M21 24h22v4H21zM21 34h22v4H21zM21 44h14v4H21z"/></>,
  search: <><path d="M28 7a19 19 0 1 0 11 34l14 14 6-6-14-14A19 19 0 0 0 28 7zm0 7a12 12 0 1 1 0 24 12 12 0 0 1 0-24z"/></>,
  user: <><circle cx="32" cy="20" r="12"/><path d="M8 58c1-15 10-23 24-23s23 8 24 23z"/></>,
  rank: <><path d="m32 5 7 15 16 2-12 11 3 17-14-8-14 8 3-17L9 22l16-2z"/><path d="M19 53h26v7H19z"/></>,
  settings: <><path d="m27 5 10 0 2 7 6 3 7-3 5 9-5 5v7l5 5-5 9-7-3-6 3-2 7H27l-2-7-6-3-7 3-5-9 5-5v-7l-5-5 5-9 7 3 6-3z"/><circle cx="32" cy="30" r="9" fill="#fff"/></>
};
export default function SolidIcon({name, size=54}:{name:string;size?:number}) {
 return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="solid-icon">
  <g fill="currentColor" stroke="none">{paths[name] || paths.ai}</g>
 </svg>;
}
