export default defineAppConfig({
  pages: [
    'pages/identity/index',
    'pages/enterHouse/index',
    'pages/tabbar/index',
    'pages/login/index',
    'pages/selfInfo/index',
    'pages/landlordLookHouse/index',
    'pages/tenantLookHouse/index',
    'pages/tenantLookLeaseHouse/index',
    'pages/report/index',
    'pages/leaseNotice/index',
    'pages/tenantReport/index',
    'pages/landlordReport/index',
    'pages/tenantRefundHistory/index',
    'pages/tenantCollect/index',
    'pages/commentHouse/index',
    'pages/houseAllComment/index',
    'pages/chatMessage/index',
    'pages/complaintList/index',
    'pages/complaint/index',
    'pages/identityVerification/index',
    'pages/existTenant/index',
    'pages/fillRentBill/index'
  ],
  window: {
    navigationStyle: 'custom',
    navigationBarTextStyle: 'black'
  },
  requiredPrivateInfos: ['chooseLocation', 'choosePoi', 'getFuzzyLocation'],
  permission: {
    'scope.userFuzzyLocation': {
      desc: '你的位置信息将用于查找您附近的房屋',
    },
  }
});
