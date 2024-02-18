import {useEffect, useState} from 'react';
import Taro from '@tarojs/taro';
import {View} from '@tarojs/components';
import {Tabbar} from '@nutui/nutui-react-taro';

import HomeImg from '@/static/images/tabbar/home.png';
import HomeImgSelected from '@/static/images/tabbar/home-select.png';
import MyImg from '@/static/images/tabbar/user.png';
import MyImgSelected from '@/static/images/tabbar/user-select.png';
import TabbarIconComp from '@/components/tabbarIcon';

import LandlordHomeComp from './landlord/home';
import LandlordUserComp from './landlord/user';
import TenantHomeComp from './tenant/home';
import TenantUserComp from './tenant/user';
import TenantMarketComp from './tenant/market';
import Navbar from '@/auxiliary/components/navbar';

interface ITabbar {
  text: string;
  icon: JSX.Element;
  iconSelected: JSX.Element;
  comp: JSX.Element;
}

export default function TabbarComp() {
  const landlordList: ITabbar[] = [
    {
      text: '首页',
      icon: <TabbarIconComp src={HomeImg}/>,
      iconSelected: <TabbarIconComp src={HomeImgSelected}/>,
      comp: <LandlordHomeComp/>,
    },
    {
      text: '我的',
      icon: <TabbarIconComp src={MyImg}/>,
      iconSelected: <TabbarIconComp src={MyImgSelected}/>,
      comp: <LandlordUserComp/>,
    },
  ];

  const tenantList: ITabbar[] = [
    {
      text: '首页',
      icon: <TabbarIconComp src={HomeImg}/>,
      iconSelected: <TabbarIconComp src={HomeImgSelected}/>,
      comp: <TenantHomeComp/>,
    },
    {
      text: '看市场',
      icon: <TabbarIconComp src={MyImg}/>,
      iconSelected: <TabbarIconComp src={MyImgSelected}/>,
      comp: <TenantMarketComp/>,
    },
    {
      text: '我的',
      icon: <TabbarIconComp src={MyImg}/>,
      iconSelected: <TabbarIconComp src={MyImgSelected}/>,
      comp: <TenantUserComp/>,
    },
  ];

  const [tabbarList, setTabbarList] = useState<Array<ITabbar>>([]);
  /**
   * 获取身份
   */
  const getIdentity = () => {
    const identity = Taro.getStorageSync('identity');
    if (identity === 'tenant') {
      setTabbarList(tenantList);
    } else {
      setTabbarList(landlordList);
    }
  };

  useEffect(() => {
    getIdentity();
  }, []);

  const [activeIdx, setActiveIdx] = useState(0);

  const handleSwitch = (idx: number) => {
    setActiveIdx(idx);
  };

  return (
    <Navbar>
      {
        tabbarList.map((item, idx) => {
          return (
            <View
              className='tabbar-page'
              style={{display: idx === activeIdx ? 'block' : 'none'}}
            >
              {item.comp}
            </View>
          )
        })
      }
      <Tabbar fixed onSwitch={handleSwitch} defaultValue={activeIdx}>
        {tabbarList.map((item, idx) => {
          return (
            <Tabbar.Item
              key={idx}
              title={item.text}
              icon={idx === activeIdx ? item.iconSelected : item.icon}
            />
          );
        })}
      </Tabbar>
    </Navbar>
  );
}
