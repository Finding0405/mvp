import MessageQueue from 'react-native/Libraries/BatchedBridge/MessageQueue';
import { Logger } from '@utils/Logger';

const bridgeListener = (message: any) => {
  Logger.debug('# Bridge Message start ...');
  Logger.log(message);
  Logger.debug('# Bridge Message end');
};

const listen = () => {
  MessageQueue.spy(bridgeListener);
};

export const RNBridge = {
  listen,
};
