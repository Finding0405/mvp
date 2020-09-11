import { Input1 } from "@components/texts";
import { viewport } from "@styles/theme";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Video from "react-native-video";

/**
 * To play video
 * @author Akshay Ambaliya
 */
interface IProps {
  videoUrl: string;
  posterImageUrl: string;
  isPLay: boolean;
  repeat?: boolean;
  videoStyle?: any;
  onVideoEnd: () => void;
}

const VideoPlayer = (props: IProps) => {
  const {
    videoUrl,
    posterImageUrl,
    isPLay = true,
    repeat = false,
    videoStyle,
    onVideoEnd,
  } = props;
  const [isPlaying, setPlaying] = useState(!isPLay);
  const [isOverlay, setOverlay] = useState(false);
  const [isBuffer, setBuffer] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setPlaying(!isPLay);
  }, [isPLay]);

  const onBuffer = ({ isBuffering }) => {
    setBuffer(isBuffering);
    setPlaying(isBuffering);
  };

  const onOverlayClick = () => {
    setOverlay(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setOverlay(false), 3000);
  };

  /**
   * on Play button click to play the video
   */
  const onPlay = () => {
    setPlaying(false);
  };

  /**
   * on pause button click to pause video
   */
  const onPause = () => {
    setPlaying(true);
  };

  return (
    <View style={videoStyle || styles.defaultVideoStyle}>
      <Video
        fullscreen={true}
        poster={posterImageUrl}
        posterResizeMode={"cover"}
        onBuffer={onBuffer} // Callback when remote video is buffering
        paused={isPlaying} // this will manage the pause and play
        source={{
          uri: videoUrl,
        }}
        style={{ ...StyleSheet.absoluteFill }}
        resizeMode="cover"
        repeat={repeat}
        onEnd={() => {
          !!onVideoEnd && onVideoEnd();
        }}
      />
      <TouchableWithoutFeedback
        onPress={onOverlayClick}
        style={styles.overlayStyle}
      >
        <View style={[styles.overlayStyle, { flex: 1 }]}>
          {isBuffer && <ActivityIndicator color="red" size="large" />}
          {isOverlay && !isBuffer && (
            <View>
              {isPlaying ? (
                <TouchableOpacity onPress={onPlay}>
                  <Input1>pause</Input1>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={onPause}>
                  <Input1>Play</Input1>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default VideoPlayer;

const styles = StyleSheet.create({
  defaultVideoStyle: {
    width: viewport.width,
    height: viewport.height,
  },
  overlayStyle: {
    justifyContent: "center",
    alignItems: "center",
  },
});
