import { LocalIcon } from '@/components';
import { EUserIdentityEnum } from '@/constants';
import useChat from '@/hooks/useChat';
import { authStore, leaseStore, repairStore } from '@/stores';
import { Tabbar } from '@nutui/nutui-react-taro';
import { View } from '@tarojs/components';
import { observer } from 'mobx-react-lite';
import { useMemo, useState } from 'react';
import ChatSession from './chatSession';
import './index.less';
import LandlordHomeComp from './landlord/home';
import LandlordUserComp from './landlord/user';
import TenantHomeComp from './tenant/home';
import TenantMarketComp from './tenant/market';
import TenantUserComp from './tenant/user';

interface ITabbar {
  text: string;
  icon: JSX.Element;
  iconSelected: JSX.Element;
  comp: JSX.Element;
  notice: number;
}

function TabbarComp() {
  const { chatMessageUnreadNum } = useChat();
  const { pendingLeaseNum } = leaseStore;
  const { pendingLandlordRepairNum } = repairStore;

  const tabbarList = useMemo<ITabbar[]>(() => {
    const { identity } = authStore;
    switch (identity) {
      case EUserIdentityEnum.Tenant:
        return [
          {
            text: '首页',
            icon: <LocalIcon name='home-icon-unselect' />,
            iconSelected: <LocalIcon name='home-icon' />,
            comp: <TenantHomeComp />,
            notice: 0,
          },
          {
            text: '看市场',
            icon: <LocalIcon name='market-icon-unselect' />,
            iconSelected: <LocalIcon name='market-icon' />,
            comp: <TenantMarketComp />,
            notice: 0,
          },
          {
            text: '消息',
            icon: <LocalIcon name='chat-icon-unselect' />,
            iconSelected: <LocalIcon name='chat-icon' />,
            comp: <ChatSession />,
            notice: chatMessageUnreadNum,
          },
          {
            text: '我的',
            icon: <LocalIcon name='user-icon-unselect' />,
            iconSelected: <LocalIcon name='user-icon' />,
            comp: <TenantUserComp />,
            notice: 0,
          },
        ];
      case EUserIdentityEnum.Landlord:
        return [
          {
            text: '首页',
            icon: <LocalIcon name='home-icon-unselect' />,
            iconSelected: <LocalIcon name='home-icon' />,
            comp: <LandlordHomeComp />,
            notice: 0,
          },
          {
            text: '消息',
            icon: <LocalIcon name='chat-icon-unselect' />,
            iconSelected: <LocalIcon name='chat-icon' />,
            comp: <ChatSession />,
            notice: chatMessageUnreadNum,
          },
          {
            text: '我的',
            icon: <LocalIcon name='user-icon-unselect' />,
            iconSelected: <LocalIcon name='user-icon' />,
            comp: <LandlordUserComp />,
            notice: pendingLeaseNum + pendingLandlordRepairNum,
          },
        ];
      default:
        return [];
    }
  }, [pendingLeaseNum, pendingLandlordRepairNum, chatMessageUnreadNum]);

  const [activeIdx, setActiveIdx] = useState(0);

  const handleSwitch = (idx: number) => {
    setActiveIdx(idx);
  };

  return (
    <View className='light'>
      {tabbarList?.map((item, idx) => {
        return (
          <View style={{ display: idx === activeIdx ? 'block' : 'none' }}>
            {item.comp}
          </View>
        );
      })}
      <Tabbar fixed onSwitch={handleSwitch} defaultValue={activeIdx}>
        {tabbarList?.map((item, idx) => {
          return (
            <Tabbar.Item
              key={idx}
              title={item.text}
              icon={idx === activeIdx ? item.iconSelected : item.icon}
              value={item.notice ? item.notice : undefined}
            />
          );
        })}
      </Tabbar>
    </View>
  );
}

export default observer(TabbarComp);
