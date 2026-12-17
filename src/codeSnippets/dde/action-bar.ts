import {
  DocumentDataExtractorScreenConfiguration,
  ScanbotDocumentDataExtractor,
} from 'react-native-scanbot-sdk';

async function startScanning() {
  try {
    /** Create an instance of the default configuration */
    const configuration = new DocumentDataExtractorScreenConfiguration();
    /** Retrieve the instance of the action bar from the configuration object. */
    const actionBar = configuration.actionBar;
    /** Configure the flash button */
    actionBar.torchButton.visible = true;
    actionBar.torchButton.backgroundColor = '#C8193C';
    actionBar.torchButton.foregroundColor = '#FFFFFF';
    /** Configure the zoom button */
    actionBar.zoomButton.visible = true;
    actionBar.zoomButton.backgroundColor = '#C8193C';
    actionBar.zoomButton.foregroundColor = '#FFFFFF';
    /** Hide the flip camera button */
    actionBar.flipCameraButton.visible = false;
    /** Start the DDE Scanner UI */
    const ddeScannerResult =
      await ScanbotDocumentDataExtractor.startExtractorScreen(configuration);
    /** Handle the result if the status is 'OK' */
    if (ddeScannerResult.status === 'OK') {
    }
  } catch (e: any) {
    console.error(e.message);
  }
}
