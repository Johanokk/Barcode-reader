import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [barcodeData, setBarcodeData] = useState('');

  // Tarkistetaan kameran luvat
  if (!permission) {
    // Ladataan lupatietoja...
    return <View />;
  }

  if (!permission.granted) {
    // Jos lupaa ei ole, näytetään nappi sen pyytämiseksi
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  // Tämä funktio ajetaan, kun viivakoodi tunnistetaan
  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    setBarcodeData(data);
    // Voit halutessasi tulostaa konsoliin tiedot debuggausta varten
    console.log(`Bar code with type ${type} and data ${data} has been scanned!`);
  };

  // Nollataan tila, jotta voidaan skannata uudestaan
  const handleScanAgain = () => {
    setScanned(false);
    setBarcodeData('');
  };

  return (
    <View style={styles.container}>
      {/* Kamera-komponentti */}
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        // Jos on jo skannattu, ei kutsuta funktiota (pysäyttää lukemisen)
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8", "qr"], // Määritellään EAN-koodit luettavaksi
        }}
      />
      
      {/* Jos koodi on luettu, näytetään tulos ja nappi */}
      {scanned && (
        <View style={styles.overlay}>
          <Text style={styles.barcodeText}>Barcode: {barcodeData}</Text>
          <Button title="SCAN AGAIN" onPress={handleScanAgain} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    color: 'white',
  },
  overlay: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.8)', // Tumma läpinäkyvä tausta
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  barcodeText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  }
});