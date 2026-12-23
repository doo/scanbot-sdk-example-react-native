import { DocumentScanningFlow } from 'react-native-scanbot-sdk';

function cameraToolbarAccessibilityLabels() {
    // @Tag("Camera screen: toolbar labels")
    const configuration = new DocumentScanningFlow();
    const toolbar = configuration.screens.camera.toolbar;
    toolbar.importButton.title.visible = true;
    toolbar.autoSnappingModeButton.title.visible = true;
    toolbar.manualSnappingModeButton.title.visible = true;
    toolbar.torchOnButton.title.visible = true;
    toolbar.torchOffButton.title.visible = true;
    // @EndTag("Camera screen: toolbar labels")
}

function cameraNonAnimatedShutterButton() {
    // @Tag("Camera screen: non-animated shutter button")
    const configuration = new DocumentScanningFlow();
    configuration.screens.camera.toolbar.shutterButton.mode = 'NON_ANIMATED';
    // @EndTag("Camera screen: non-animated shutter button")
}

function reviewReorderAccessibilityControls() {
    // @Tag("Review screen: reorder accessibility controls")
    const configuration = new DocumentScanningFlow();
    configuration.screens.reorderPages.menu.visible = true;
    // @EndTag("Review screen: reorder accessibility controls")
}

function reviewZoomAccessibilityControls() {
    // @Tag("Review screen: zoom accessibility controls")
    const configuration = new DocumentScanningFlow();
    configuration.screens.review.zoomOverlay.controlButton.visible = true;
    // @EndTag("Review screen: zoom accessibility controls")
}

function croppingAccessibilityControls() {
    // @Tag("Cropping screen: accessibility controls")
    const configuration = new DocumentScanningFlow();
    configuration.screens.cropping.accessibilityToolbar.visible = true;
    // @EndTag("Cropping screen: accessibility controls")
}

function cameraPolygonOutlineMode() {
    // @Tag("Camera screen: polygon outline mode")
    const configuration = new DocumentScanningFlow();
    configuration.screens.camera.polygon.outlineMode = 'STROKE';
    // @EndTag("Camera screen: polygon outline mode")
}

function croppingPolygonOutlineMode() {
    // @Tag("Cropping screen: polygon outline mode")
    const configuration = new DocumentScanningFlow();
    configuration.screens.cropping.croppingPolygonOutlineMode = 'STROKE';
    // @EndTag("Cropping screen: polygon outline mode")
}
