/**
 * TrekGPT React Native App
 * @format
 */
import 'react-native-gesture-handler'; // Must be at the top
import React from 'react';

import { StatusBar, StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PaperProvider } from 'react-native-paper';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';

import { store, persistor } from '@store/index';
import { RootNavigator } from '@navigation/index';
import { colors } from '@theme/colors';
import { mapService } from '@services/maps/map.service';

const queryClient = new QueryClient();

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  toastBase: {
    borderLeftWidth: 0,
    backgroundColor: colors.surface,
  },
  toastContent: {
    paddingHorizontal: 15,
  },
  toastText1: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  toastText2: {
    fontSize: 13,
    color: colors.muted,
  },
});

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={styles.toastBase}
      contentContainerStyle={styles.toastContent}
      text1Style={styles.toastText1}
      text2Style={styles.toastText2}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={styles.toastBase}
      contentContainerStyle={styles.toastContent}
      text1Style={styles.toastText1}
      text2Style={styles.toastText2}
    />
  ),
};

function App(): React.JSX.Element {
  React.useEffect(() => {
    mapService.requestLocationPermission().catch((err) => {
      console.warn('Initial location permission check error:', err);
    });
  }, []);

  return (
    <GestureHandlerRootView style={styles.flexOne}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <QueryClientProvider client={queryClient}>
            <PaperProvider>
              <SafeAreaProvider>
                <BottomSheetModalProvider>
                  <StatusBar
                    barStyle="light-content"
                    backgroundColor={colors.background}
                  />
                  <RootNavigator />
                </BottomSheetModalProvider>
              </SafeAreaProvider>
            </PaperProvider>
          </QueryClientProvider>
        </PersistGate>
      </Provider>
      <Toast config={toastConfig} position="top" topOffset={40} />
    </GestureHandlerRootView>
  );
}

export default App;
