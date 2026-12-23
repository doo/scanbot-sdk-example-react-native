import { CreditCardScannerScreenConfiguration } from 'react-native-scanbot-sdk';

function actionBarAccessibilityLabels() {
    // @Tag("Accessibility")
    const configuration = new CreditCardScannerScreenConfiguration();
    configuration.actionBar.zoomButton.title.visible = true;
    configuration.actionBar.torchButton.title.visible = true;
    // @EndTag("Accessibility")
}
