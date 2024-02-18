export default defineAppConfig({
  pages: [
    'pages/identity/index',
    'pages/addHouse/index',
    'pages/tabbar/index',
    'pages/login/index',
    'pages/selfInfo/index',
    'pages/modifyName/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'white',
  },
  requiredPrivateInfos: ['chooseLocation', 'choosePoi', 'getFuzzyLocation'],
});
