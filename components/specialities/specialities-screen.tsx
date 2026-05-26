import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SpecialtyCard } from '@/components/specialities/specialty-card';
import { BrandShape } from '@/components/ui/brand-shape';
import { currentLearner, specialtyGroups } from '@/constants/specialities';
import { Color, FontFamily } from '@/constants/theme';

export function SpecialitiesScreen() {
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState(0);
  const searchInputRef = useRef<TextInput>(null);
  const filteredSpecialties = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return specialtyGroups;
    }

    return specialtyGroups
      .map((specialty) => {
        const titleMatches = specialty.title.toLowerCase().includes(query);
        const matchingItems = specialty.items.filter((item) => item.toLowerCase().includes(query));

        if (titleMatches) {
          return specialty;
        }

        if (matchingItems.length > 0) {
          return { ...specialty, items: matchingItems, count: String(matchingItems.length).padStart(2, '0') };
        }

        return null;
      })
      .filter((specialty): specialty is (typeof specialtyGroups)[number] => Boolean(specialty));
  }, [search]);

  function handleSpecialtyPress() {
    router.replace('/(tabs)');
  }

  return (
    <View style={styles.screen}>
      <BrandShape variant="topCurve" style={styles.headerShape} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.heroContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{currentLearner.initials}</Text>
          </View>
          <View style={styles.heroCopy}>
            <Text style={styles.heroCaption}>{currentLearner.welcomeMessage}</Text>
            <Text style={styles.heroName}>{currentLearner.name}</Text>
          </View>
        </View>

        <View style={styles.searchSection}>
          <View style={styles.searchWrap}>
            <TextInput
              ref={searchInputRef}
              onChangeText={setSearch}
              placeholder="Enter the name of your specialty...."
              placeholderTextColor="#817D6C"
              style={styles.searchInput}
              value={search}
            />
            <Pressable
              accessibilityLabel="Search specialties"
              accessibilityRole="button"
              hitSlop={10}
              onPress={() => searchInputRef.current?.focus()}>
              <FontAwesome color="#817D6C" name="search" size={30} />
            </Pressable>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Specialties</Text>

          <View style={styles.list}>
            {filteredSpecialties.length > 0 ? filteredSpecialties.map((specialty, index) => (
              <SpecialtyCard
                key={specialty.title}
                count={specialty.count}
                isOpen={openIndex === index}
                items={specialty.items}
                onItemPress={handleSpecialtyPress}
                onPress={() => setOpenIndex((currentIndex) => (currentIndex === index ? -1 : index))}
                title={specialty.title}
              />
            )) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No specialties found.</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
    overflow: 'hidden',
  },
  headerShape: {
    height: 250,
  },
  safeArea: {
    flex: 1,
    zIndex: 1,
  },
  heroContent: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 34,
    paddingTop: 38,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#BDEFFF',
    borderRadius: 999,
    height: 70,
    justifyContent: 'center',
    width: 70,
  },
  avatarText: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  heroCopy: {
    flex: 1,
  },
  heroCaption: {
    color: '#D4D4D4',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
  heroName: {
    color: '#F2F2E9',
    fontFamily: FontFamily.poppins.bold,
    fontSize: 38,
    lineHeight: 48,
  },
  searchSection: {
    backgroundColor: Color.background,
    paddingBottom: 18,
    paddingHorizontal: 22,
    paddingTop: 18,
    marginHorizontal: 22,
    marginTop: 82,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 8,
  },
  searchWrap: {
    alignItems: 'center',
    backgroundColor: '#FFF1BF',
    borderRadius: 14,
    flexDirection: 'row',
    gap: 12,
    minHeight: 66,
    paddingHorizontal: 18,
  },
  searchInput: {
    color: Color.boldText,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
    padding: 0,
  },
  content: {
    paddingBottom: 40,
    paddingHorizontal: 22,
    paddingTop: 84,
  },
  sectionTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 28,
    lineHeight: 36,
  },
  list: {
    gap: 12,
    marginTop: 28,
  },
  emptyState: {
    alignItems: 'center',
    borderColor: '#E8E8E8',
    borderRadius: 14,
    borderWidth: 1,
    padding: 24,
  },
  emptyText: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
