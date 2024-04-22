import { useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { View } from '@tarojs/components';
import { Tabbar } from '@nutui/nutui-react-taro';
import HomeImg from '@/static/images/tabbar/home.png';
import HomeImgSelected from '@/static/images/tabbar/home-select.png';
import MyImg from '@/static/images/tabbar/user.png';
import MyImgSelected from '@/static/images/tabbar/user-select.png';
import HouseMarketImg from '@/static/images/tabbar/house-market.png';
import HouseMarketImgSelected from '@/static/images/tabbar/house-market-select.png';
import TabbarIconComp from '@/components/TabbarIcon';
import LandlordHomeComp from './landlord/home';
import LandlordUserComp from './landlord/user';
import TenantHomeComp from './tenant/home';
import TenantUserComp from './tenant/user';
import TenantMarketComp from './tenant/market';
import authenticateStore from '@/stores/AuthStore';
import AuthConstant from '@/constant/AuthConstant';
import useLease from '@/hooks/useLease';
import useReport from '@/hooks/useReport';
import useChat from '@/hooks/useChat';
import './index.less';

interface ITabbar {
  text: string;
  icon: JSX.Element;
  iconSelected: JSX.Element;
  comp: JSX.Element;
  notice: number;
}

function TabbarComp() {
  const {leasePendingNoticeNum} = useLease();
  const {landlordReportPendingNoticeNum} = useReport();
  const {chatMessageUnreadNum} = useChat();
  const landlordList: ITabbar[] = [
    {
      text: '首页',
      icon: <TabbarIconComp src={ HomeImg }/>,
      iconSelected: <TabbarIconComp src={ HomeImgSelected }/>,
      comp: <LandlordHomeComp/>,
      notice: 0
    },
    {
      text: '我的',
      icon: <TabbarIconComp src={ MyImg }/>,
      iconSelected: <TabbarIconComp src={ MyImgSelected }/>,
      comp: <LandlordUserComp/>,
      notice: leasePendingNoticeNum + landlordReportPendingNoticeNum + chatMessageUnreadNum
    },
  ];

  const tenantList: ITabbar[] = [
    {
      text: '首页',
      icon: <TabbarIconComp src={ HomeImg }/>,
      iconSelected: <TabbarIconComp src={ HomeImgSelected }/>,
      comp: <TenantHomeComp/>,
      notice: 0
    },
    {
      text: '看市场',
      icon: <TabbarIconComp src={ HouseMarketImg }/>,
      iconSelected: <TabbarIconComp src={ HouseMarketImgSelected }/>,
      comp: <TenantMarketComp/>,
      notice: 0
    },
    {
      text: '我的',
      icon: <TabbarIconComp src={ MyImg }/>,
      iconSelected: <TabbarIconComp src={ MyImgSelected }/>,
      comp: <TenantUserComp/>,
      notice: chatMessageUnreadNum
    },
  ];

  /**
   * 获取身份
   */
  const getIdentity = () => {
    if (authenticateStore.identity === AuthConstant.TENANT) { // 租客
      return tenantList;
    } else if (authenticateStore.identity === AuthConstant.LANDLORD) { // 房东
      return landlordList;
    }
  };

  let tabbarList = useMemo(() => {
    return getIdentity();
  }, [leasePendingNoticeNum, landlordReportPendingNoticeNum, chatMessageUnreadNum]);

  const [activeIdx, setActiveIdx] = useState(0);

  const handleSwitch = (idx: number) => {
    setActiveIdx(idx);
  };

  return (
    <View className='light'>
      {
        tabbarList?.map((item, idx) => {
          return (
            <View
              style={ {display: idx === activeIdx ? 'block' : 'none'} }
            >
              { item.comp }
            </View>
          );
        })
      }
      <Tabbar fixed onSwitch={ handleSwitch } defaultValue={ activeIdx }>
        { tabbarList?.map((item, idx) => {
          return (
            <Tabbar.Item
              key={ idx }
              title={ item.text }
              icon={ idx === activeIdx ? item.iconSelected : item.icon }
              value={ item.notice ? item.notice : undefined }
            />
          );
        }) }
      </Tabbar>
    </View>
  );
}

export default observer(TabbarComp);