import { Dimensions } from 'react-native';

export const viewport = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
};


export const TABBED_SECTION_VERTICAL_MARGIN = viewport.height * 0.012;
export const TABBED_SECTION_VERTICAL_PADDING = viewport.height * 0.02;
export const TABBED_SECTION_HEADER_VERTICAL_PADDING = viewport.width * 0.06;
export const TABBED_SECTION_CONTENT_HEADER_VERTICAL_PADDING = viewport.height * 0.012;
export const TABBED_SECTION_HEADER_HORIZONTAL_MARGIN = viewport.width * 0.05;
export const TABBED_SECTION_CARD_HORIZONTAL_PADDING = viewport.width * 0.06;
export const TABBED_SECTION_TOPIC_VERTICAL_PADDING = viewport.height * 0.02;
