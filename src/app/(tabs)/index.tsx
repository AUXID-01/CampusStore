import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.brandTitle}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationBadge}>
            <Text style={styles.locationText}>North Block Campus</Text>
          </View>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#64748B"
        />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.introText}>
            Find spiral notebooks, drafting kits, insulated flasks, and quick study snacks stocked right inside North Block so you never walk into a lecture unprepared.
          </Text>

          <View style={styles.infoBlock}>
            <Text style={styles.infoHeading}>North Block Pickup Counter</Text>
            <Text style={styles.infoBody}>
              Open Monday through Saturday from 8:00 AM to 9:00 PM beside the Central Library breezeway. Morning shelf restocks finish before the first 8:30 AM lab session.
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoHeading}>Built for Campus Days</Text>
            <Text style={styles.infoBody}>
              Everything on the shelf is curated for student schedules, from graph paper pads and scientific calculators to umbrella sleeves and late-night dorm coffee cans.
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoHeading}>Midterm & Finals Hours</Text>
            <Text style={styles.infoBody}>
              During exam weeks, the counter stays open until 11:30 PM so evening study groups can grab spare pens, index cards, and hydration bottles anytime.
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoHeading}>Student-Friendly Pricing</Text>
            <Text style={styles.infoBody}>
              Every item carries transparent campus pricing with zero hidden delivery markups. Browse upcoming category shelves here as new sections roll out.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandBlock: {
    flex: 1,
    paddingRight: 12,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1B2A4A',
    letterSpacing: -0.4,
  },
  tagline: {
    fontSize: 13,
    fontWeight: '500',
    color: '#475569',
    marginTop: 2,
  },
  locationBadge: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D8D5CC',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#141E30',
    marginBottom: 18,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#141E30',
    marginBottom: 8,
  },
  introText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
    marginBottom: 20,
  },
  infoBlock: {
    borderTopColor: '#E2DFD7',
    borderTopWidth: 1,
    paddingTop: 16,
    marginBottom: 18,
  },
  infoHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B2A4A',
    marginBottom: 6,
  },
  infoBody: {
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
  },
});
