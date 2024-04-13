import { Button, Image, View } from '@tarojs/components';
import Taro, { navigateTo, redirectTo, showToast } from '@tarojs/taro';
import settingImg from '@/static/images/icon/setting.png';
import arrowImg from '@/static/images/icon/arrow-right.png';
import repairRecordImg from '@/static/images/icon/repair-report.png';
import myCollectImg from '@/static/images/icon/collect.png';
import rentalHistoryImg from '@/static/images/icon/rental-history.png';
import AlterComp from '@/components/Alter';
import Navbar from '@/components/Navbar';
import './index.less';
import { useEffect, useMemo, useState } from 'react';
import authStore from '@/stores/AuthStore';
import useIdentity from '@/hooks/useIdentity';
import userStore from '@/stores/UserStore';
import { observer } from 'mobx-react-lite';
import systemStore from '@/stores/SystemStore';
import useTenant from '@/hooks/useTenant';
import useChat from '@/hooks/useChat';
import ChatImg from '@/static/images/icon/chat.png';
import ImageComp from '@/components/Image';
import useSocket from '@/hooks/useSocket';
import { eventCenter } from '@tarojs/runtime';
import EventConstant from '@/constant/EventConstant';
import SwitchIdentityImg from '@/static/images/icon/switch-identity.png';
import ComplaintImg from '@/static/images/icon/complaint.png';

const TenantUserComp = () => {
  const {user} = userStore;
  const {isLogin} = authStore;
  const {getUserInfo} = useIdentity();
  const {tenantLogout} = useTenant();
  const {initChatSessionList, getChatSessionList, chatMessageUnreadNum} = useChat();
  const {connectWebSocketLogic} = useSocket();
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
      icon: <Image src={ repairRecordImg } className='icon'/>,
      text: '报修记录',
      name: 'repairRecord',
      to: '/pages/tenantReport/index',
      notice: 0,
    }, {
      icon: <Image src={ myCollectImg } className='icon'/>,
      text: '我的收藏',
      name: 'myCollect',
      to: '/pages/tenantCollect/index',
      notice: 0,
    }, {
      icon: <Image src={ rentalHistoryImg } className='icon'/>,
      text: '租房历史',
      name: 'rentalHistory',
      to: '/pages/tenantRefundHistory/index',
      notice: 0,
    }, {
      icon: <Image src={ ChatImg } className='message-icon'/>,
      text: '消息中心',
      name: 'messageCenter',
      to: '/pages/chatSession/index',
      notice: chatMessageUnreadNum
    }, {
      icon: <Image src={ ComplaintImg } className='icon'/>,
      text: '投诉建议',
      name: 'complaint',
      to: '/pages/complaintList/index',
      notice: 0
    }
  ], [chatMessageUnreadNum]);

  // 获取租客的会话列表
  initChatSessionList();
  // 链接 websocket
  connectWebSocketLogic();

  useEffect(() => {
    // 获取租客信息
    getUserInfo();
    // 有人发信息，则需要重新获取 对话列表、对话最新消息、对方信息
    eventCenter.on(EventConstant.GET_SESSION_VARIOUS, async () => {
      // 重新获取 session 对话列表
      await getChatSessionList();
    });
  }, []);

  /**
   * 确认退出登录
   */
  const confirmLogout = () => {
    tenantLogout();
    setLogoutPopupVisible(false);
    Taro.showToast({
      title: '已退出登录！',
    });
  };

  /**
   * 去租客功能区详细页面
   * @param url 页面路径
   */
  const toTenantDetail = (url: string) => {
    if (!isLogin) {
      showToast({
        title: '请先登录！',
        icon: 'error'
      });
      return;
    }
    navigateTo({url});
  };

  /**
   * 切换身份
   */
  const switchIdentity = () => {
    // 切换身份之前保存当前身份作为上一次身份
    authStore.setPreIdentityState(authStore.identity);
    authStore.clearIdentityState();
    redirectTo({
      url: '/pages/identity/index',
    });
  };

  return (
    <Navbar className='tenant-user-container' style={ {height: systemStore.notNavbarHaveTabbarHeight} }>
      <View className='bg-header'>
        <Image
          src={ SwitchIdentityImg }
          className='switch-identity-icon'
          style={ {top: systemStore.navbarHeight - 36 + 'px'} }
          onClick={ switchIdentity }
        />
      </View>
      <View className='user-main'>
        <View
          onClick={ () => navigateTo({url: isLogin ? '/pages/selfInfo/index' : '/pages/login/index'}) }
          className='user-info'
        >
          <View className='img-wrap'>
            <ImageComp src={ user?.headImg }/>
          </View>
          <View
            className='user-name font-bold'>{ isLogin ? user?.name : '请登录' }</View>
        </View>
        <View className='body'>
          {
            domainList.map(domain => {
              return (
                <View
                  key={ domain.name }
                  onClick={ () => toTenantDetail(domain.to) }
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
};

export default observer(TenantUserComp);
