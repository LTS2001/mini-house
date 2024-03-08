import { Image, View } from '@tarojs/components';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import { ImagePreview } from '@nutui/nutui-react-taro';
import { useState } from 'react';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import './index.less';

interface IProps {
  houses?: HouseInfoEntity.IResultHouseInfos;
}

const HouseImageList = (props: IProps) => {
  const {houses} = props;

  // 图片预览
  const [showPreview, setShowPreview] = useState(false);
  const [previewPoint, setPreviewPoint] = useState(1);

  /**
   * 设置图片预览
   */
  const openShowPreview = (idx: number) => {
    setPreviewPoint(idx + 1);
    setShowPreview(true);
  };

  return (
    <>
      <View className='house-img-container'>
        {
          JSON.parse(houses?.headImg || '[]').map((url: string, idx: number) => {
            return (
              <View
                onClick={ () => openShowPreview(idx) }
                key={ idx }
                className={ `house-img ${ JSON.parse(houses?.headImg || '[]').length === 1 ? 'one-img' : '' }` }
              >
                <Image src={ `${ ImgUrl.serverRoot }/${ url }` } mode='aspectFill'/>
              </View>
            );
          })
        }
      </View>
      <ImagePreview
        images={ JSON.parse(houses?.headImg || '[]').map((src: string) => ({src: `${ ImgUrl.serverRoot }/${ src }`})) }
        visible={ showPreview }
        defaultValue={ previewPoint }
        onClose={ () => setShowPreview(false) }
      />
    </>
  );
};

export default HouseImageList;