/* eslint-env jest */
import 'react-native-gesture-handler/jestSetup';
import { Keyboard } from 'react-native';

jest.spyOn(Keyboard, 'addListener').mockReturnValue({ remove: jest.fn() });

jest.mock('react-native-worklets', () => require('react-native-worklets/src/mock'));

jest.mock('react-native-reanimated', () => {
  const reanimated = require('react-native-reanimated/mock');
  reanimated.default.call = () => {};
  return reanimated;
});

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));

jest.mock('react-native-mmkv', () => {
  const mockStorage = {
    set: jest.fn(),
    getString: jest.fn(),
    getNumber: jest.fn(),
    getBoolean: jest.fn(),
    delete: jest.fn(),
    remove: jest.fn(),
    clearAll: jest.fn(),
  };
  return {
    MMKV: jest.fn().mockImplementation(() => mockStorage),
    createMMKV: jest.fn().mockReturnValue(mockStorage),
  };
});

jest.mock('react-native-nitro-modules', () => ({
  NitroModules: {
    getNativeModule: jest.fn(),
  },
}));

jest.mock('react-native-compressor', () => ({
  Image: {
    compress: jest.fn().mockResolvedValue('file://mock-compressed-image.jpg'),
  },
  Video: {
    compress: jest.fn().mockResolvedValue('file://mock-compressed-video.mp4'),
  },
  Audio: {
    compress: jest.fn().mockResolvedValue('file://mock-compressed-audio.mp3'),
  },
}));

jest.mock('react-native-image-picker', () => ({
  launchCamera: jest.fn(),
  launchImageLibrary: jest.fn(),
}));

jest.mock('@react-native-firebase/app', () => ({
  initializeApp: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => () => ({
  signInWithCredential: jest.fn(),
  signOut: jest.fn(),
  onAuthStateChanged: jest.fn(),
  currentUser: null,
}));

jest.mock('@react-native-firebase/firestore', () => () => ({
  collection: jest.fn(),
}));

jest.mock('@react-native-firebase/storage', () => () => ({
  ref: jest.fn(),
}));

jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn().mockResolvedValue(true),
    signIn: jest.fn(),
    signOut: jest.fn(),
    isSignedIn: jest.fn().mockResolvedValue(false),
  },
}));

jest.mock('@react-native-community/geolocation', () => ({ requestAuthorization: jest.fn() }));

jest.mock('react-native-permissions', () => ({
  check: jest.fn().mockResolvedValue('granted'),
  request: jest.fn().mockResolvedValue('granted'),
  PERMISSIONS: { IOS: { LOCATION_WHEN_IN_USE: 'location' }, ANDROID: { ACCESS_FINE_LOCATION: 'location' } },
  RESULTS: { GRANTED: 'granted' },
}));

jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockMapView = (props: any) => React.createElement(View, props, props.children);
  const MockMarker = (props: any) => React.createElement(View, props, props.children);
  const MockPolyline = (props: any) => React.createElement(View, props, props.children);
  const MockCallout = (props: any) => React.createElement(View, props, props.children);
  return {
    __esModule: true,
    default: MockMapView,
    Marker: MockMarker,
    Polyline: MockPolyline,
    Callout: MockCallout,
    PROVIDER_GOOGLE: 'google',
    PROVIDER_DEFAULT: 'default',
  };
});

jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter');
