import { Image, View, Button } from '@tarojs/components';
import { observer } from 'mobx-react-lite';
import settingImg from '@/static/images/icon/setting.png';
import maintenanceImg from '@/static/images/icon/maintenance.png';
import leaseImg from '@/static/images/icon/lease.png';
import arrowImg from '@/static/images/icon/arrow-right.png';
import ChatImg from '@/static/images/icon/chat.png';
import './index.less';
import Taro, { navigateTo } from '@tarojs/taro';
import { useEffect, useMemo, useState } from 'react';
import AlterComp from '@/components/Alter';
import houseStore from '@/stores/HouseStore';
import userStore from '@/stores/UserStore';
import authStore from '@/stores/AuthStore';
import useIdentity from '@/hooks/useIdentity';
import Navbar from '@/components/Navbar';
import systemStore from '@/stores/SystemStore';
import useLandlord from '@/hooks/useLandlord';
import useLease from '@/hooks/useLease';
import useReport from '@/hooks/useReport';
import useChat from '@/hooks/useChat';
import ImageComp from '@/components/Image';

function User() {
  const {getUserInfo} = useIdentity();
  const {getPendingLease, getTenantsByLandlordId, landlordLogout} = useLandlord();
  const {leaseSocketLogic, leasePendingNoticeNum} = useLease();
  const {getReportByLandlordId, landlordReportPendingNoticeNum, reportSocketLogic} = useReport();
  const {chatSocketLogic, initChatSessionList, chatMessageUnreadNum} = useChat();
  const {user, releaseTenant} = userStore;
  const {isLogin} = authStore;
  // 确认退出登录弹出框
  const [logoutPopupVisible, setLogoutPopupVisible] = useState(false);
  // 功能区列表
  const domainList = useMemo(() => [
    {
      icon: <Image src={ settingImg } className='icon'/>,
      text: '个人设置',
      name: 'personalSettings',
      to: '/pages/selfInfo/index',
      notice: 0,
    }, {
      icon: <Image src={ maintenanceImg } className='icon'/>,
      text: '房屋维修',
      name: 'houseRepair',
      to: '/pages/landlordReport/index',
      notice: landlordReportPendingNoticeNum
    }, {
      icon: <Image src={ leaseImg } className='icon'/>,
      text: '租赁申请',
      name: 'leaseApplication',
      to: '/pages/leaseNotice/index',
      notice: leasePendingNoticeNum
    }, {
      icon: <Image src={ ChatImg } className='message-icon'/>,
      text: '消息中心',
      name: 'messageCenter',
      to: '/pages/chatSession/index',
      notice: chatMessageUnreadNum
    }
  ], [leasePendingNoticeNum, landlordReportPendingNoticeNum, chatMessageUnreadNum]);

  // 租赁申请socket的逻辑，并监听租客的租赁申请
  leaseSocketLogic((data: any) => {
    try {
      JSON.parse(data as string);
      // 获取待处理的租赁申请
      getPendingLease();
    } catch (_) {
    }
  });
  // 维修申请socket的逻辑，并监听租客的报修申请
  reportSocketLogic((data: any) => {
    try {
      JSON.parse(data as string);
      // 重新获取房东的房屋维修（租客的报修申请）
      user?.id && getReportByLandlordId(user.id);
    } catch (_) {
    }
  });
  // chat socket的逻辑，并监听租客的chat信息
  chatSocketLogic((res) => {
    console.log('landlord user', res);
  });

  // 获取房东的会话列表
  initChatSessionList();

  /**
   * 跳转登录页面
   */
  const toLogin = () => {
    isLogin ? Taro.navigateTo({
      url: '/pages/selfInfo/index'
    }) : Taro.navigateTo({
      url: '/pages/login/index',
    });
  };

  /**
   * 退出登录
   */
  const confirmLogout = () => {
    landlordLogout();
    setLogoutPopupVisible(false);
    Taro.showToast({
      title: '已退出登录！',
    });
  };

  useEffect(() => {
    // 获取房东信息
    getUserInfo();
    // 获取该房东已经租赁房屋的租客信息列表
    getTenantsByLandlordId();
    // 获取待处理的租赁申请
    getPendingLease();
  }, []);

  useEffect(() => {
    // 获取房东的房屋报修（租客的报修记录）
    user?.id && getReportByLandlordId(user.id);
  }, [user?.id]);

  return (
    <Navbar
      className='landlord-user-container'
      style={ {height: systemStore.notNavbarHaveTabbarHeight} }
    >
      <View
        onClick={ toLogin }
        className='header'
      >
        <ImageComp
          src={ user?.headImg }
          className='header-img'
        />
        <View className='header-name font-bold'>
          { isLogin ? user?.name : '请登录' }
        </View>
      </View>
      <View className='info'>
        <View className='have-house'>
          <View className='count font-bold'>{ houseStore.houseNumberTotal }</View>
          <View className='title'>已有房屋</View>
        </View>
        <View className='have-tenant'>
          <View className='count font-bold'>{ releaseTenant?.length }</View>
          <View className='title'>已有租客</View>
        </View>
      </View>
      <View className='body'>
        {
          domainList.map(domain => {
            return (
              <View
                key={ domain.name }
                onClick={ () => navigateTo({url: domain.to}) }
                className='domain-item'
              >
                { domain.icon }
                <View className='text'>{ domain.text }</View>
                {
                  domain.notice ? <View className='badge'>{ domain.notice }</View> : null
                }
                <Image src={ arrowImg } className='arrow-icon'/>
              </View>
            );
          })
        }
      </View>
      { isLogin && (
        <Button className='logout-btn' onClick={ () => setLogoutPopupVisible(true) }>
          退出登录
        </Button>
      ) }
      <AlterComp
        visible={ logoutPopupVisible }
        onClose={ () => setLogoutPopupVisible(false) }
        onConfirm={ confirmLogout }
        content='您确定要退出登录吗？'
      />
    </Navbar>
  );
}

export default observer(User);
