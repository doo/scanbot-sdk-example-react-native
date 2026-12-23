import React, {useCallback, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {ActionButton} from '@components';
import {PrimaryRouteNavigationProp, Screens} from '@utils';

// @Tag("MRZ Scanner View Example")
import {
  MrzScannerConfiguration,
  MrzScannerResult,
  SBError,
  ScanbotMRZScannerView,
  ScanbotMRZScannerViewHandle,
} from 'react-native-scanbot-sdk';

export function MrzScannerViewScreen() {
  const navigation = useNavigation<PrimaryRouteNavigationProp>();
  const ref = useRef<ScanbotMRZScannerViewHandle>(null);
  const handlingResult = useRef(false);
  const [flashEnabled, setFlash] = useState<boolean>(false);
  const [finderVisible, setFinderVisible] = useState<boolean>(true);
  const [scanningEnabled, setScanningEnabled] = useState<boolean>(true);
  const [scannerConfiguration] = useState<MrzScannerConfiguration>(
    new MrzScannerConfiguration({
      incompleteResultHandling: 'ACCEPT',
    }),
  );

  useFocusEffect(
    useCallback(() => {
      handlingResult.current = false;
      setScanningEnabled(true);
    }, []),
  );

  const onToggleFinder = useCallback(() => {
    setFinderVisible(f => !f);
  }, []);

  const onToggleFlash = useCallback(() => {
    setFlash(f => !f);
  }, []);

  const onMrzScannerResult = useCallback(
    (result: MrzScannerResult) => {
      if (!result.success || handlingResult.current) {
        return;
      }
      handlingResult.current = true;
      setScanningEnabled(false);

      navigation.navigate(Screens.MRZ_RESULT, {
        mrzDocument: result.document,
        rawMRZ: result.rawMRZ,
      });
    },
    [navigation],
  );

  const onError = useCallback((error: SBError) => {
    console.warn('MRZ scanner error', error.type);
  }, []);

  return (
    <View style={styles.container}>
      <ScanbotMRZScannerView
        ref={ref}
        onMRZScannerResult={onMrzScannerResult}
        onError={onError}
        scanningEnabled={scanningEnabled}
        flashEnabled={flashEnabled}
        finderIsVisible={finderVisible}
        finderLineColor={'#C8193C'}
        finderLineWidth={3}
        finderCornerRadius={20}
        scannerConfiguration={scannerConfiguration}
      />
      <View pointerEvents={'box-none'} style={styles.overlayContainer}>
        <View style={styles.buttonContainer}>
          <ActionButton onPress={onToggleFinder} label={'Toggle Finder'} />
          <ActionButton onPress={onToggleFlash} label={'Toggle Flash'} />
        </View>
      </View>
    </View>
  );
}
// @EndTag("MRZ Scanner View Example")

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlayContainer: {
    position: 'absolute',
    zIndex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: '4%',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    gap: 22,
  },
});
