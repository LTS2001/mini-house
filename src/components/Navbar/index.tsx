import { ArrowLeft } from '@nutui/icons-react-taro';
import { Text, View } from '@tarojs/components';
import { getSystemInfoSync, navigateBack } from '@tarojs/taro';
import cls from 'classnames';
import { observer } from 'mobx-react-lite';
import { CSSProperties, PropsWithChildren, useEffect, useState } from 'react';
interface IProps {
  className?: string;
  style?: CSSProperties;
  title?: string;
  mode?: 'back' | 'home';
  onClickBack?: () => Promise<void>;
  header?: React.ReactNode;
}

function Navbar(props: IProps & PropsWithChildren) {
  const { className, title, mode, onClickBack, header, style } = props;
  const [navbarHeight, setNavbarHeight] = useState(0);
  const [canBack, setCanBack] = useState(false);

  useEffect(() => {
    const { statusBarHeight } = getSystemInfoSync();
    statusBarHeight ? setNavbarHeight(statusBarHeight + 44) : 0;
  }, []);

  useEffect(() => {
    if (canBack) {
      navigateBack();
      setCanBack(false);
    }
  }, [canBack]);

  const handleBack = async () => {
    await onClickBack?.();
    setCanBack(true);
  };

  return (
    <View className={cls('light', className)} style={style}>
      {header
        ? header
        : mode && (
            <View
              className='flex items-center justify-center sticky top-0 pb-3 box-border z-50 border-b shadow-md text-lg bg-zinc-50'
              style={{
                minHeight: navbarHeight + 'px',
                paddingTop: navbarHeight - 36 + 'px',
              }}
            >
              {mode === 'back' && (
                <View
                  className='absolute left-4 w-8 h-8 cursor-pointer'
                  onClick={handleBack}
                >
                  <ArrowLeft />
                </View>
              )}
              <Text>{title}</Text>
            </View>
          )}
      {props.children}
    </View>
  );
}

export default observer(Navbar);
