import { DocumentDataExtractorScreenConfiguration } from 'react-native-scanbot-sdk';

function actionBarAccessibilityLabels() {
    // @Tag("Accessibility")
    const configuration = new DocumentDataExtractorScreenConfiguration();
    configuration.actionBar.zoomButton.title.visible = true;
    configuration.actionBar.torchButton.title.visible = true;
    // @EndTag("Accessibility")
}
