import {Linking, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useCallback} from 'react';
import {COLORS} from '@theme';

export function FeatureItem({
  onPress,
  title,
}: {
  title: string;
  onPress(): void;
}) {
  return (
    <View style={styles.sectionItemContainer}>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.sectionItem}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
}

export function FeatureHeader({title}: {title: string}) {
  return <Text style={styles.sectionHeader}>{title.toUpperCase()}</Text>;
}

export function FeatureGroup({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.group}>
      {title ? <Text style={styles.sectionSubHeader}>{title}</Text> : null}
      <View style={styles.groupItems}>{children}</View>
    </View>
  );
}

export function ScanbotLearnMore() {
  const onPress = useCallback(() => {
    Linking.openURL('https://scanbot.io');
  }, []);

  return (
    <View style={styles.sectionItemContainer}>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.sectionFooter}>Learn More About Scanbot SDK</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    paddingLeft: 12,
  },
  groupItems: {
    paddingLeft: 12,
  },
  sectionItem: {
    fontSize: 16,
    marginTop: 14,
    marginBottom: 5,
  },
  sectionItemContainer: {
    paddingLeft: 16,
    borderBottomColor: '#bdbdbd',
    borderBottomWidth: 1,
  },
  sectionHeader: {
    fontSize: 18,
    marginTop: 25,
    marginBottom: 0,
    fontWeight: 'bold',
    color: '#696969',
  },
  sectionSubHeader: {
    fontSize: 14,
    marginTop: 16,
    paddingLeft: 8,
    fontWeight: '600',
    color: COLORS.SCANBOT_RED,
  },
  sectionFooter: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 25,
    marginBottom: 10,
    color: COLORS.SCANBOT_RED,
  },
});
