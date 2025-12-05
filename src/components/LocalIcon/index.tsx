import { TLocalIcon } from '@/types/global';
import { Image, ImageProps, ITouchEvent } from '@tarojs/components';
import cls from 'classnames';
import { useCallback } from 'react';

interface IProps {
  name: TLocalIcon;
  className?: string;
  onClick?: (event: ITouchEvent) => void;
  mode?: keyof ImageProps.Mode;
}

export default function LocalIcon(props: IProps) {
  const { name, className, onClick, mode } = props;
  const getIconSize = useCallback((name: TLocalIcon) => {
    switch (name) {
      case 'chat-icon':
        return 'w-6 h-6';
      case 'chat-icon-unselect':
        return 'w-6 h-6';
      case 'arrow-right':
        return 'w-4 h-4';
      default:
        return 'w-5 h-5';
    }
  }, []);
  return (
    <Image
      src={require(`@/static/images/icons/${name}.png`)}
      className={cls([getIconSize(name), className])}
      mode={mode}
      onClick={onClick}
    />
  );
}
