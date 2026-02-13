import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },

  heroContainer: {
    position: "relative",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 24,
  },

  heroImage: {
    width: "100%",
    height: 200,
  },

  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  heroButtons: {
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
  },

  banner: {
    backgroundColor: "#27272a",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },

  bannerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },

  bannerSubtitle: {
    fontSize: 14,
    color: "#e5e5e5",
    marginTop: 4,
  },

  bannerButton: {
    marginTop: 12,
    backgroundColor: "#fff",
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    fontWeight: "600",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  link: {
    color: "#22c55e",
    fontWeight: "600",
  },
});
