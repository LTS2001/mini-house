import {
  ImageProps,
  ITouchEvent,
  Image as TaroImage,
} from '@tarojs/components';
import { SERVER_IMAGE_ROOT, DEFAULT_IMG } from '@/constants';

interface IProps {
  src?: string;
  className?: string;
  onClick?: (event: ITouchEvent) => void;
  mode?: keyof ImageProps.Mode;
}

export default function Image(props: IProps) {
  const { src = DEFAULT_IMG, className, onClick, mode = 'aspectFill' } = props;
  return (
    <TaroImage
      src={`${SERVER_IMAGE_ROOT}${src}`}
      className={className}
      mode={mode}
      onClick={onClick}
    />
  );
}
