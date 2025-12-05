/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{html,js,ts,jsx,tsx}'],
  corePlugins: {
    // 小程序不需要 preflight，因为这主要是给 h5 的，如果你要同时开发多端，你应该使用 process.env.TARO_ENV 环境变量来控制它
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        // 全局色
        'cr-main': 'var(--cr-main)',
        'cr-bg': 'var(--cr-bg)',
        'cr-up': 'var(--cr-up)',
        'cr-down': 'var(--cr-down)',
        'cr-level': 'var(--cr-level)',
        
        // 文字颜色
        'cr-font-grey': 'var(--cr-font-grey)',
        'cr-font-light-grey': 'var(--cr-font-light-grey)',
        'cr-font-main-spec': 'var(--cr-font-main-spec)',
        'cr-font-second-spec': 'var(--cr-font-second-spec)',
        'cr-font-main': 'var(--cr-font-main)',
        'cr-font-second': 'var(--cr-font-second)',
        
        // 配色
        'mini-first': 'var(--mini-first)',
        'mini-second': 'var(--mini-second)',
        'mini-third': 'var(--mini-third)',
        'mini-fourth': 'var(--mini-fourth)',
        'mini-fifth': 'var(--mini-fifth)',
        'mini-sixth': 'var(--mini-sixth)',
        
        // 背景
        'bg-first': 'var(--bg-first)',
        'bg-second': 'var(--bg-second)',
        'bg-third': 'var(--bg-third)',
        'bg-fourth': 'var(--bg-fourth)',
        'bg-fifth': 'var(--bg-fifth)',
        'bg-sixth': 'var(--bg-sixth)',
        
        // 文字
        'font-first': 'var(--font-first)',
        'font-second': 'var(--font-second)',
        'font-third': 'var(--font-third)',
        'font-fourth': 'var(--font-fourth)',
        'font-fifth': 'var(--font-fifth)',
        
        // 分割线
        'split-line': 'var(--split-line)',
        'split-line2': 'var(--split-line2)',
        'cr-split-line': 'var(--cr-split-line)',
        'cr-split-line2': 'var(--cr-split-line2)',
        
        // 链接
        'link-first': 'var(--link-first)',
        'cr-link': 'var(--cr-link)',
        'cr-high-light': 'var(--cr-high-light)',
        
        // 阴影
        'box-shadow': 'var(--box-shadow)',
        'box-shadow2': 'var(--box-shadow2)',
        
        // 组件
        'cr-card-bg': 'var(--cr-card-bg)',
        'cr-card-bg2': 'var(--cr-card-bg2)',
        'cr-disabled': 'var(--cr-disabled)',
        'cr-warning': 'var(--cr-warning)',
        'cr-other': 'var(--cr-other)',
      },
      fontSize: {
        'ex-large': 'var(--font-ex-large)',
        'larger': 'var(--font-larger)',
        'large': 'var(--font-large)',
        'ex-midder': 'var(--font-ex-midder)',
        'middler': 'var(--font-middler)',
        'middle': 'var(--font-middle)',
        'normal': 'var(--font-normal)',
        'ex-normal': 'var(--font-ex-normal)',
        'small': 'var(--font-small)',
        'smaller': 'var(--font-smaller)',
        'ex-small': 'var(--font-ex-small)',
      },
      boxShadow: {
        'custom': 'var(--box-shadow)',
        'custom2': 'var(--box-shadow2)',
      },
    },
  },
};
