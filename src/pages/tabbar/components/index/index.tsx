import { Form, Input, Skeleton } from '@nutui/nutui-react-taro';
import { View, Text } from '@tarojs/components';
import { Home } from '@nutui/icons-react-taro';

import HomeComp from '.';
import CateComp from '../tabbar/components/cate';
import CartComp from '../tabbar/components/cart';
import MyComp from '../tabbar/components/my';

import HomeImg from '../../images/tabbar_home.png';
import HomeImgSelected from '../../images/tabbar_home_on.png';
import CateImg from '../../images/tabbar_cate.png';
import CateImgSelected from '../../images/tabbar_cate_on.png';
import CartImg from '../../images/tabbar_cart.png';
import CartImgSelected from '../../images/tabbar_cart_on.png';
import MyImg from '../../images/tabbar_my.png';
import MyImgSelected from '../../images/tabbar_my_on.png';

import './index.less';

export default function HomeComp() {
  const tabbarList = [
    {
      text: '首页',
      icon: <Image style={{ height: '24px' }} mode='heightFix' src={HomeImg} />,
      iconSelected: (
        <Image
          style={{ height: '24px' }}
          mode='heightFix'
          src={HomeImgSelected}
        />
      ),
      comp: <HomeComp />,
    },
    {
      text: '分类',
      icon: <Image style={{ height: '24px' }} mode='heightFix' src={CateImg} />,
      iconSelected: (
        <Image
          style={{ height: '24px' }}
          mode='heightFix'
          src={CateImgSelected}
        />
      ),
      comp: <CateComp />,
    },
    {
      text: '购物车',
      icon: <Image style={{ height: '24px' }} mode='heightFix' src={CartImg} />,
      iconSelected: (
        <Image
          style={{ height: '24px' }}
          mode='heightFix'
          src={CartImgSelected}
        />
      ),
      comp: <CartComp />,
    },
    {
      text: '我的',
      icon: <Image style={{ height: '24px' }} mode='heightFix' src={MyImg} />,
      iconSelected: (
        <Image
          style={{ height: '24px' }}
          mode='heightFix'
          src={MyImgSelected}
        />
      ),
      comp: <MyComp />,
    },
  ];

  const [acticeIdx, setActiveIdx] = useState(0);

  const handleSwitch = (idx: number) => {
    setActiveIdx(idx);
  };
  return (
    <View className='form-container'>
      <Form labelPosition='left' divider>
        <Form.Item>
          <View className='flex items-center'>
            <Text>姓名：</Text>
            <View className='flex input'>
              <Home />
              <Input placeholder='请输入您的姓名' />
            </View>
          </View>
        </Form.Item>

        <Form.Item label='姓名：'>
          {/* <Home /> */}
          <Input placeholder='请输入您的姓名' />
        </Form.Item>
      </Form>

      <View className='card'>
        <Skeleton
          animated
          rows={3}
          title
          avatar
          avatarSize='70px'
          avatarShape='square'
        />
      </View>
    </View>
  );
}
