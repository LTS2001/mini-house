const path = require('path');
const { UnifiedWebpackPluginV5 } = require('weapp-tailwindcss/webpack');
const config = {
  projectName: 'mini-house',
  date: '2023-12-18',
  designWidth: 375,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
    375: 2 / 1,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: ['@tarojs/plugin-html'],
  defineConstants: {},
  copy: {
    patterns: [],
    options: {},
  },
  framework: 'react',
  compiler: {
    type: 'webpack5',
    prebundle: { enable: false },
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {
          selectorBlackList: ['nut-'],
        },
      },
      url: {
        enable: true,
        config: {
          limit: 1024, // 设定转换尺寸上限
        },
      },
      cssModules: {
        enable: true, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: 'module', // 转换模式，取值为 global/module
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
    webpackChain(chain) {
      chain.merge({
        plugin: {
          install: {
            plugin: UnifiedWebpackPluginV5,
            args: [
              {
                appType: 'taro',
                // 下面个配置，会开启 rem -> rpx 的转化
                rem2rpx: true,
              },
            ],
          },
        },
      });
      // 直接在 chain 对象上添加配置
      chain.plugin('ignore-css-order').use({
        apply: (compiler) => {
          compiler.hooks.afterEnvironment.tap('IgnoreCssOrder', () => {
            const plugins = compiler.options.plugins || [];
            plugins.forEach((plugin) => {
              if (
                plugin &&
                plugin.constructor &&
                plugin.constructor.name === 'MiniCssExtractPlugin'
              ) {
                plugin.options = { ...plugin.options, ignoreOrder: true };
              }
            });
          });
        },
      });
    },
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    // esnextModules: ['nutui-react'],
    postcss: {
      pxtransform: {
        enable: true,
        config: {
          selectorBlackList: ['nut-'],
        },
      },
      autoprefixer: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: 'module', // 转换模式，取值为 global/module
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
  },
  alias: {
    '@/api': path.resolve(__dirname, '..', 'src/api'),
    '@/business': path.resolve(__dirname, '..', 'src/business'),
    '@/components': path.resolve(__dirname, '..', 'src/components'),
    '@/constant': path.resolve(__dirname, '..', 'src/constant'),
    '@/constants': path.resolve(__dirname, '..', 'src/constants'),
    '@/entities': path.resolve(__dirname, '..', 'src/entities'),
    '@/hooks': path.resolve(__dirname, '..', 'src/hooks'),
    '@/request': path.resolve(__dirname, '..', 'src/request'),
    '@/static': path.resolve(__dirname, '..', 'src/static'),
    '@/stores': path.resolve(__dirname, '..', 'src/stores'),
    '@/utils': path.resolve(__dirname, '..', 'src/utils'),
    '@/pages': path.resolve(__dirname, '..', 'src/pages'),
  },
};
module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'));
  }
  return merge({}, config, require('./prod'));
};
