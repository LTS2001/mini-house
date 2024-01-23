export default defineAppConfig({
  pages: [
    'pages/addHouse/index',
    'pages/identity/index',
    'pages/tabbar/index',
    'pages/login/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black',
  },
  requiredPrivateInfos: ['chooseLocation', 'choosePoi', 'getFuzzyLocation'],
});
