import React, {useCallback, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {ActionButton} from '@components';
import {PrimaryRouteNavigationProp, Screens} from '@utils';

// @Tag("Check Scanner View Example")
import {
  CheckScannerConfiguration,
  CheckScanningResult,
  SBError,
  ScanbotCheckScannerView,
  ScanbotCheckScannerViewHandle,
} from 'react-native-scanbot-sdk';

export function CheckScannerViewScreen() {
  const navigation = useNavigation<PrimaryRouteNavigationProp>();
  const ref = useRef<ScanbotCheckScannerViewHandle>(null);
  const handlingResult = useRef(false);
  const [flashEnabled, setFlash] = useState<boolean>(false);
  const [finderVisible, setFinderVisible] = useState<boolean>(true);
  const [scanningEnabled, setScanningEnabled] = useState<boolean>(true);
  const [scannerConfiguration] = useState<CheckScannerConfiguration>(
    new CheckScannerConfiguration({
      // Accepted check standards. Optional, by default - all checks are accepted
      acceptedCheckStandards: [
        'USA',
        'FRA',
        'KWT',
        'AUS',
        'IND',
        'ISR',
        'UAE',
        'CAN',
      ],
      documentDetectionMode: 'DETECT_AND_CROP_DOCUMENT',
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

  const onCheckScannerResult = useCallback(
    async (result: CheckScanningResult) => {
      const succeeded =
        result.status === 'SUCCESS' ||
        result.status === 'SUCCESS_BUT_LOW_CONFIDENCE_RESULT';
      if (!succeeded || handlingResult.current) {
        return;
      }
      handlingResult.current = true;
      setScanningEnabled(false);

      try {
        const buffer = await result.croppedImage?.encodeImage();
        navigation.navigate(Screens.CHECK_SCANNER_RESULT, {
          checkDocument: result.check,
          status: result.status,
          buffer,
        });
      } catch (error) {
        console.warn('Failed to handle check scanner result', error);
        handlingResult.current = false;
        setScanningEnabled(true);
      }
    },
    [navigation],
  );

  const onError = useCallback((error: SBError) => {
    console.warn('Check scanner error', error.type);
  }, []);

  return (
    <View style={styles.container}>
      <ScanbotCheckScannerView
        ref={ref}
        onCheckScannerResult={onCheckScannerResult}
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
// @EndTag("Check Scanner View Example")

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
