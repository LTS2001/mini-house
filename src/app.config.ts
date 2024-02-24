export default defineAppConfig({
  pages: [
    'pages/identity/index',
    'pages/enterHouse/index',
    'pages/tabbar/index',
    'pages/login/index',
    'pages/selfInfo/index',
    'pages/houseInfo/index',
  ],
  window: {
    navigationStyle: 'custom',
  },
  requiredPrivateInfos: ['chooseLocation', 'choosePoi', 'getFuzzyLocation'],
});
