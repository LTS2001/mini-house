import { TLocalImage } from '@/types/global';
import { Image, ImageProps, ITouchEvent } from '@tarojs/components';

interface IProps {
  name: TLocalImage;
  className?: string;
  onClick?: (event: ITouchEvent) => void;
  mode?: keyof ImageProps.Mode;
}

export default function LocalImage(props: IProps) {
  const { name, className, onClick, mode } = props;
  return (
    <Image
      src={require(`@/static/images/imgs/${name}.png`)}
      className={className}
      mode={mode}
      onClick={onClick}
    />
  );
}
