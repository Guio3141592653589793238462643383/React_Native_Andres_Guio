import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import { SkillCard } from './components/SkillCard';
import { ProjectCard } from './components/ProjectCard';
import foto from './assets/LISA.png'; // Imagen local

// ==================== INTERFACES ====================
interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

interface Skill {
  id: string;
  emoji: string;
  name: string;
}

interface Project {
  id: string;
  emoji: string;
  title: string;
  description: string;
  tags: string[];
}

// ==================== DATOS ====================
const personalInfo = {
  name: 'Andrés Felipe Guio Aponte',
  title: 'Desarrollador React Native',
  avatar: foto, // ahora es el módulo de imagen, no un string
  bio: 'Say No More',
};

const contacts: ContactInfo[] = [
  { icon: '📧', label: 'Email', value: 'pipeguio11@email.com' },
  { icon: '📍', label: 'Ubicación', value: 'Bogotá, Colombia' },
  { icon: '🔗', label: 'GitHub', value: 'github.com/Guio3141592653589793238462643383' },
];

const skills: Skill[] = [
  { id: '1', emoji: '⚛️', name: 'React Native' },
  { id: '2', emoji: '📘', name: 'TypeScript' },
  { id: '3', emoji: '🎨', name: 'Diseño UI/UX' },
  { id: '4', emoji: '📱', name: 'Expo' },
  { id: '5', emoji: '🔥', name: 'JavaScript' },
  { id: '6', emoji: '🎯', name: 'Git & GitHub' },
];

const projects: Project[] = [
  {
    id: '1',
    emoji: '👤',
    title: 'App de Perfil Personal',
    description:
      'Adentrate a ver mis proyectos:.',
    tags: ['React Native', 'TypeScript'],
  },
  {
    id: '2',
    emoji: '📋',
    title: 'Lista de Contactos',
    description: 'Mira mi lista de contactos!!',
    tags: ['@Vanessatvtapiera', '@Ashmichi'],
  },
];

// ==================== COMPONENTE PRINCIPAL ====================
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerText}>MI APP PERSONAL</Text>
        </View>

        {/* AVATAR */}
        <View style={styles.avatarContainer}>
          <Image source={personalInfo.avatar} style={styles.avatar} />
        </View>

        {/* INFO PERSONAL */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{personalInfo.name}</Text>
          <Text style={styles.title}>{personalInfo.title}</Text>
        </View>

        {/* CONTACTO */}
        <View style={styles.section}>
          {contacts.map((contact, index) => (
            <View key={index} style={styles.contactRow}>
              <Text style={styles.contactIcon}>{contact.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.contactLabel}>{contact.label}</Text>
                <Text style={styles.contactValue}>{contact.value}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* SOBRE MÍ */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📖 Sobre Mí</Text>
          <Text style={styles.description}>{personalInfo.bio}</Text>
        </View>

        {/* HABILIDADES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💪 Mis Habilidades</Text>
          {skills.map((skill) => (
            <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
          ))}
        </View>

        {/* PROYECTOS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 Mis Proyectos</Text>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              emoji={project.emoji}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ==================== ESTILOS ====================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#2563EB',
    height: 180,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
  headerText: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -60,
    marginBottom: 16,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: '#fff',
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
  title: {
    fontSize: 18,
    color: '#6B7280',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactIcon: {
    fontSize: 22,
    marginRight: 12,
    width: 30,
  },
  contactLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  contactValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  description: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 22,
  },
});
