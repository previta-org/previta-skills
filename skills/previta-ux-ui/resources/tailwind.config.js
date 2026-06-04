/** Previta — Tailwind theme mapped to design tokens.
 *  Use the CSS vars from tokens.css as the runtime source of truth; this config
 *  exposes them as Tailwind utilities (bg-primary, text-brand, rounded-pill, etc.).
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        navy:  { 50:'#e6eef3',100:'#c0d3df',200:'#8badc4',300:'#5786a6',400:'#2c6688',500:'#004269',600:'#003a5c',700:'#002f4a',800:'#002338',900:'#001724' },
        green: { 50:'#f1f8e6',100:'#dcedbf',200:'#c2e093',300:'#a3d05f',400:'#8cc23f',500:'#7CB62D',600:'#6aa024',700:'#53801b',800:'#3d5f14',900:'#2a420d' },
        blue:  { 50:'#e9f4fd',100:'#c7e2fa',200:'#9bccf5',300:'#6fb5ef',400:'#54a8ec',500:'#3D9BE9',600:'#2f86cf',700:'#246aa6',800:'#1a4f7c',900:'#103354' },
        gray:  { 50:'#f7f9fa',100:'#eef1f4',200:'#dde8eb',300:'#c4ccd4',400:'#97a3b0',500:'#6b7785',600:'#4a5562',700:'#324158',800:'#1f2937',900:'#111827' },
        primary: '#3D9BE9',
        brand:   '#004269',
        accent:  '#7CB62D',
        success: '#2e9e2e',
        warning: '#c97a00',
        danger:  '#cf3a2e',
        info:    '#3D9BE9',
      },
      fontFamily: {
        sans:    ['Inter','Helvetica Neue','Helvetica','Arial','system-ui','sans-serif'],
        display: ['Futura PT','Poppins','Inter','sans-serif'],
        mono:    ['JetBrains Mono','ui-monospace','Menlo','monospace'],
      },
      fontSize: {
        xs:'0.75rem', sm:'0.875rem', base:'1rem', lg:'1.125rem', xl:'1.25rem',
        '2xl':'1.5rem','3xl':'1.875rem','4xl':'2.25rem','5xl':'3rem',
      },
      borderRadius: { sm:'4px', md:'8px', lg:'12px', xl:'16px', '2xl':'24px', pill:'9999px' },
      boxShadow: {
        xs:'0 1px 2px rgba(0,66,105,0.06)',
        sm:'0 1px 3px rgba(0,66,105,0.08), 0 1px 2px rgba(0,66,105,0.06)',
        md:'0 4px 12px rgba(0,66,105,0.10)',
        lg:'0 12px 28px rgba(0,66,105,0.12)',
        focus:'0 0 0 3px rgba(61,155,233,0.45)',
      },
      maxWidth: { form:'720px', container:'1200px' },
      transitionTimingFunction: { standard:'cubic-bezier(0.2,0,0,1)', emphasized:'cubic-bezier(0.3,0,0.1,1)' },
    },
  },
  plugins: [],
};
