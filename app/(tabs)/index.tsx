import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

// Временные данные
const projectFacts = [
  "Пенопласт арқылы көше тіректеріне ұзақ мерзімді бояу жасауға болады",
  "Тәжірибеде пенопластты ксилол еріткішінде ерітіп, бояу алынады",
  "Пенопласт қалдықтарын пайдалы мақсатта қолдануға болады",
  "Алынған бояу әдеттегі бояуларға қарағанда үнемді әрі тиімді",
  "Пенопласттың 98%-ы ауадан тұрады, бұл оны жеңіл материал етеді",
  "Қазақстанда пенопласт өндірісі құрылыс саласында дамиды",
  "Пенопласт экологияға әсерін азайту үшін қайта өңделуі мүмкін"
];

const getRandomFact = () => {
  const randomIndex = Math.floor(Math.random() * projectFacts.length);
  return projectFacts[randomIndex];
};

export default function HomeScreen() {
  const [dailyFact, setDailyFact] = useState('');

  useEffect(() => {
    setDailyFact(getRandomFact());
  }, []);

  const refreshFact = () => {
    setDailyFact(getRandomFact());
  };

  return (
    <ScrollView style={styles.container}>
      {/* Герой-секция */}
      <View style={styles.heroSection}>
        <Text style={styles.heroIcon}>🎨</Text>
        <Text style={styles.heroTitle}>Пенопласт бояу жобасы</Text>
        <Text style={styles.heroSubtitle}>
          Көше тіректеріне арналған ұзақ мерзімді бояу технологиясы
        </Text>
        <View style={styles.heroStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Әдіс</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Материал</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>90%</Text>
            <Text style={styles.statLabel}>Үнем</Text>
          </View>
        </View>
      </View>

      {/* Основные разделы */}
      <View style={styles.mainSections}>
        <Text style={styles.sectionTitle}>Зерттеу бағыттары</Text>

        <View style={styles.sectionsGrid}>
          <Link href="/(tabs)/about" asChild>
            <TouchableOpacity style={[styles.sectionCard, styles.materialCard]}>
              <Text style={styles.sectionIcon}>📖</Text>
              <Text style={styles.sectionName}>Бояу туралы</Text>
              <Text style={styles.sectionDescription}>
                Пенопластты бояудың технологиясы мен артықшылықтары
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/experiment" asChild>
            <TouchableOpacity style={[styles.sectionCard, styles.experimentCard]}>
              <Text style={styles.sectionIcon}>⚗️</Text>
              <Text style={styles.sectionName}>Әдістер</Text>
              <Text style={styles.sectionDescription}>
                Бояу дайындау және қолдану әдістемелері
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/types" asChild>
            <TouchableOpacity style={[styles.sectionCard, styles.typesCard]}>
              <Text style={styles.sectionIcon}>🧱</Text>
              <Text style={styles.sectionName}>Материалдар</Text>
              <Text style={styles.sectionDescription}>
                Бояу үшін қолданылатын материалдар түрлері
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/usage" asChild>
            <TouchableOpacity style={[styles.sectionCard, styles.usageCard]}>
              <Text style={styles.sectionIcon}>🏛️</Text>
              <Text style={styles.sectionName}>Қолданыс</Text>
              <Text style={styles.sectionDescription}>
                Көше конструкцияларында қолдану ерекшеліктері
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      {/* Факт проекта */}
      <View style={styles.projectFactSection}>
        <View style={styles.factHeader}>
          <Text style={styles.factTitle}>Жоба фактісі</Text>
          <TouchableOpacity onPress={refreshFact} style={styles.refreshButton}>
            <Text style={styles.refreshIcon}>🔄</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.factContent}>
          <Text style={styles.factText}>
            {dailyFact}
          </Text>
        </View>
      </View>

      {/* Преимущества метода */}
      <View style={styles.benefitsSection}>
        <Text style={styles.sectionTitle}>Артықшылықтары</Text>

        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>💰</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Үнемді</Text>
              <Text style={styles.benefitDescription}>
                Дәстүрлі бояуларға қарағанда 90% арзан
              </Text>
            </View>
          </View>

          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🌱</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Экологиялық</Text>
              <Text style={styles.benefitDescription}>
                Қалдық пенопластты пайдалы мақсатта қолдану
              </Text>
            </View>
          </View>

          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>⏱️</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Ұзақ мерзімді</Text>
              <Text style={styles.benefitDescription}>
                5-7 жылға дейін сапасын сақтайды
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroSection: {
    backgroundColor: '#2E7D32',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
  },
  heroIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 20,
    marginBottom: 20,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'white',
    opacity: 0.8,
  },
  mainSections: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#212121',
    textAlign: 'center',
  },
  sectionsGrid: {
    gap: 16,
  },
  sectionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  materialCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#2E7D32',
  },
  experimentCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#9C27B0',
  },
  typesCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#1976D2',
  },
  usageCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#ED6C02',
  },
  sectionIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  sectionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  projectFactSection: {
    backgroundColor: '#E8F5E8',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  factHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  factTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  refreshButton: {
    padding: 8,
    backgroundColor: 'white',
    borderRadius: 20,
  },
  refreshIcon: {
    fontSize: 16,
  },
  factContent: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
  },
  factText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4b5563',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  benefitsSection: {
    padding: 20,
    paddingTop: 0,
  },
  benefitsList: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  benefitItemLast: {
    marginBottom: 0,
  },
  benefitIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  benefitDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  bottomSpacer: {
    height: 20,
  },
});