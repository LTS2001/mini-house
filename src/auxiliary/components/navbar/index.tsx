import { Text, View } from '@tarojs/components';
import { useEffect, useState } from 'react';
import Taro from '@tarojs/taro';
import { ArrowLeft } from '@nutui/icons-react-taro';
import './index.less';

interface IProps {
  className?: string;
  title?: string;
  bgColor?: string;
  mode?: 'back' | 'home';
  color?: string;

  [pro: string]: any;
}

function Navbar(props: IProps) {

  const [navbarHeight, setNavbarHeight] = useState(0);

  useEffect(() => {
    const {statusBarHeight} = Taro.getSystemInfoSync();
    statusBarHeight ? setNavbarHeight(statusBarHeight + 44) : 0;
  }, []);

  return (() => {
    const {
      className = '',
      title = '',
      bgColor = 'var(--bg-first)',
      mode = '',
      color = 'var(--font-first)'
    } = props;
    return (
      <View className={ `light ${ className }` }>
        <View
          className='font-bold page-navbar'
          style={
            {
              display: mode ? 'flex' : 'none',
              height: navbarHeight + 'px',
              backgroundColor: bgColor,
              color
            }
          }>
          { mode === 'back' ?
            <ArrowLeft className='navbar-left-arrow' onClick={ () => Taro.navigateBack() }/> : null }
          <Text>{ title }</Text>
        </View>
        { props.children }
      </View>
    );
  })();
}

export default Navbar;
