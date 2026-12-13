import { SafeAreaView } from "react-native-safe-area-context";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const hobbies = [
  "Exploring new technology",
  "Listening to music",
  "Playing online games",
  "Spending time with family and friends",
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#15334B" />
      <View style={styles.screen}>
        <View style={styles.header}>
          <Image
            source={require("./assets/profile.png")}
            style={styles.profileImage}
            accessibilityLabel="Profile photo"
          />
          <View style={styles.profileText}>
            <Text style={styles.name}>James C. Tamayo</Text>
            <Text style={styles.course}>
              BS Information Technology (BSIT 3-2)
            </Text>
          </View>
        </View>

        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.paragraph}>
              Hi! I am James C. Tamayo, a third-year BSIT 3-2 student who enjoys
              learning how digital tools can solve everyday problems. I am
              curious about how apps are designed and how technology connects
              people.
            </Text>
            <Text style={styles.paragraph}>
              In my studies, I am building a foundation in programming,
              computer systems, and web and mobile development. Each project is
              an opportunity to practice, ask questions, and turn an idea into
              something useful.
            </Text>
            <Text style={styles.paragraph}>
              I value patience, creativity, and working well with others. My
              goal is to keep improving my skills and use what I learn to make
              technology more helpful and accessible.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Hobbies</Text>
            {hobbies.map((hobby) => (
              <View key={hobby} style={styles.hobbyRow}>
                <View style={styles.hobbyDot} />
                <Text style={styles.hobbyText}>{hobby}</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>A Little Inspiration</Text>
            <Text style={styles.paragraph}>
              A small reminder to stay curious and keep learning.
            </Text>
            <Image
              source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
              style={styles.onlineImage}
              accessibilityLabel="React Native logo"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2026 James C. Tamayo | BSIT 3-2
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#15334B",
  },
  screen: {
    flex: 1,
    backgroundColor: "#F2F6F8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 22,
    backgroundColor: "#15334B",
  },
  profileImage: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: "#B7E4D2",
    backgroundColor: "#D8E7E8",
  },
  profileText: {
    flex: 1,
    marginLeft: 18,
  },
  name: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 5,
  },
  course: {
    color: "#D3E5ED",
    fontSize: 14,
    fontWeight: "500",
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 18,
    paddingBottom: 24,
  },
  card: {
    padding: 18,
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    shadowColor: "#15334B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    color: "#15334B",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  paragraph: {
    color: "#465B67",
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 12,
  },
  hobbyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 11,
  },
  hobbyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 11,
    backgroundColor: "#339879",
  },
  hobbyText: {
    flex: 1,
    color: "#465B67",
    fontSize: 15,
  },
  onlineImage: {
    width: 60,
    height: 60,
    marginTop: 2,
    borderRadius: 12,
    backgroundColor: "#EAF3F6",
  },
  footer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#15334B",
  },
  footerText: {
    color: "#D3E5ED",
    fontSize: 13,
    fontWeight: "500",
  },
});
