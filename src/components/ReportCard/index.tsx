import { observer } from 'mobx-react-lite';
import { Text, View } from '@tarojs/components';
import TagComp from '@/components/Tag';
import BusinessConstant from '@/constant/BusinessConstant';
import ImageComp from '@/components/Image';
import ImageConstant from '@/constant/ImageConstant';
import { CommonUtil } from '@/utils/CommonUtil';
import { ImagePreview, Video } from '@nutui/nutui-react-taro';
import { useState } from 'react';
import './index.less';

interface IProps {
  key?: number;
  houseName: string;
  status: number;
  reason: string;
  createdAt: Date;
  updatedAt: Date;
  images: string[];
  video: string;
  FooterSlotComp?: JSX.Element;
  isSlot?: boolean;
}

function ReportCard(props: IProps) {
  const {
    key = new Date().toString(),
    houseName,
    status,
    reason,
    createdAt,
    updatedAt,
    images,
    video,
    FooterSlotComp,
    isSlot,
  } = props;

  const [currentImagePreview, setCurrentImagePreview] = useState<Array<{ src: string }>>();
  const [videoPreview, setVideoPreview] = useState<{ src: string, type: string }>();
  const [imagePreviewVisible, setImagePreviewVisible] = useState(false);
  const [videoPreviewVisible, setVideoPreviewVisible] = useState(false);
  const [previewPoint, setPreviewPoint] = useState(1);

  /**
   * 查看图片
   * @param images
   * @param idx
   */
  const toLookImage = (images: string[], idx: number) => {
    setCurrentImagePreview(images.map((src: string) => ({src: `${ ImageConstant.SERVER_ROOT }/${ src }`})));
    setPreviewPoint(idx + 1);
    setImagePreviewVisible(true);
  };

  /**
   * 查看视频
   * @param video
   */
  const toLookVideo = (video: string) => {
    setVideoPreview({
      src: `${ ImageConstant.SERVER_ROOT }/${ video }`,
      type: 'video/mp4'
    });
    setVideoPreviewVisible(true);
  };

  /**
   * 视频点击
   */
  const clickVideo = () => {
    setVideoPreviewVisible(false);
  };

  return (
    <View>
      <View className='report-card-container' key={ key }>
        <View className='house-name'>
          <Text>{ houseName }</Text>
          <TagComp
            content={ status === BusinessConstant.REPORT_COMPLETE ? '已维修' : '维修中' }
            bgColor={ status === BusinessConstant.REPORT_COMPLETE ? 'var(--mini-first)' : 'var(--mini-fifth)' }
          />
        </View>
        <View className='report-content'>
          <View className='reason'>
            <Text style={ {whiteSpace: 'nowrap'} }>问题描述：</Text>
            <Text>{ reason }</Text>
          </View>
          <View className='medium-wrap'>
            {
              images.map((url: string, i: number) => {
                return (
                  <ImageComp
                    src={ url }
                    className='report-image'
                    onClick={ () => toLookImage(images, i) }
                  />
                );
              })
            }
            {
              video && <ImageComp
                src={ ImageConstant.DEFAULT_VIDEO_COVER_IMG }
                className='report-image'
                onClick={ () => toLookVideo(video) }
              /> }
          </View>
          <View className='report-date'>
            <Text>报修申请日期：</Text>
            <Text className='date'>{ CommonUtil.formatUtcTime(createdAt) }</Text>
          </View>
          { status === BusinessConstant.REPORT_COMPLETE ?
            <View className='report-date'>
              <Text>完成维修日期：</Text>
              <Text className='date'>{ CommonUtil.formatUtcTime(updatedAt) }</Text>
            </View> : null
          }
        </View>
        { isSlot ? FooterSlotComp : null }
      </View>
      <ImagePreview
        images={ currentImagePreview }
        visible={ imagePreviewVisible }
        defaultValue={ previewPoint }
        onClose={ () => setImagePreviewVisible(false) }
      />
      {
        videoPreviewVisible ?
          (<Video
            source={ videoPreview }
            style={ {height: '100vh', position: 'absolute', top: '0', left: '0', zIndex: '99'} }
            loop={ true }
            autoplay={ true }
            onClick={ clickVideo }
          />) : null
      }
    </View>
  );
}

export default observer(ReportCard);