import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Image, Modal, TouchableWithoutFeedback, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const DATA = [
  {
    id: '1',
    name: 'Firulais',
    description: 'Perrito criollo, color miel. Visto por última vez en el centro.',
    date: '2023-10-25',
    raza: 'Criollo',
    color: 'Miel',
    type: 'Perro',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=500&q=60',
  },
  {
    id: '2',
    name: 'Michi',
    description: 'Gato negro con collar rojo. Se perdió por la zona de Altozano.',
    date: '2023-10-26',
    raza: 'Desconocida',
    color: 'Negro',
    type: 'Gato',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=60',
  },
  {
    id: '3',
    name: 'Luna',
    description: 'Perrita Husky, ojos azules. Muy dócil.',
    date: '2023-10-20',
    raza: 'Husky',
    color: 'Blanco/Gris',
    type: 'Perro',
    image: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=500&q=60',
  },
  {
    id: '4',
    name: 'Simba',
    description: 'Gato naranja atigrado. Tiene una mancha blanca en la nariz.',
    date: '2023-10-28',
    raza: 'Atigrado',
    color: 'Naranja',
    type: 'Gato',
    image: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=500&q=60',
  },
  {
    id: '5',
    name: 'Rocky',
    description: 'Bulldog francés, lleva un suéter azul.',
    date: '2023-10-27',
    raza: 'Bulldog Francés',
    color: 'Negro',
    type: 'Perro',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=500&q=60',
  },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedColor, setSelectedColor] = useState(null);
  const [showColorModal, setShowColorModal] = useState(false);
  
  const [selectedRaza, setSelectedRaza] = useState(null);
  const [showRazaModal, setShowRazaModal] = useState(false);
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const uniqueColors = Array.from(new Set(DATA.map(item => item.color)));
  const uniqueRazas = Array.from(new Set(DATA.map(item => item.raza)));

  let filteredData = DATA.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedColor) {
    filteredData = filteredData.filter(item => item.color === selectedColor);
  }

  if (selectedRaza) {
    filteredData = filteredData.filter(item => item.raza === selectedRaza);
  }

  if (selectedDate) {
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    filteredData = filteredData.filter(item => item.date === formattedDate);
  }

  const onDateChange = (event, date) => {
    setShowDatePicker(false);
    if (date) {
      setSelectedDate(date);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('DetallesMascota', { pet: item })}
    >
      <Image source={{ uri: item.image }} style={styles.petImage} />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.tagText}>{item.raza} • {item.color}</Text>
        </View>
        <Text style={styles.date}>Perdido el: {item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🐾 Mascotas Perdidas</Text>
        <Text style={styles.headerSubtitle}>Ayúdalos a regresar a casa</Text>
      </View>

      {/* SEARCH AND FILTER */}
      <View style={styles.searchFilterContainer}>
        <View style={styles.searchBox}>
          <MaterialIcons name="search" size={24} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar mascota..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.filtersContainer}>
          <TouchableOpacity 
            style={selectedRaza ? styles.filterBadgeActive : styles.filterBadge}
            onPress={() => setShowRazaModal(true)}
          >
            <MaterialIcons name="pets" size={16} color={selectedRaza ? '#FFF' : '#00B8D4'} style={{marginRight: 4}} />
            <Text style={selectedRaza ? styles.filterTextActive : styles.filterText}>
              {selectedRaza ? selectedRaza : 'Raza'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={selectedDate ? styles.filterBadgeActive : styles.filterBadge}
            onPress={() => {
              if (selectedDate) {
                setSelectedDate(null);
              } else {
                setShowDatePicker(true);
              }
            }}
          >
            <MaterialIcons 
              name={selectedDate ? "close" : "date-range"} 
              size={16} 
              color={selectedDate ? '#FFF' : '#00B8D4'} 
              style={{marginRight: 4}} 
            />
            <Text style={selectedDate ? styles.filterTextActive : styles.filterText}>
              {selectedDate ? `${String(selectedDate.getDate()).padStart(2, '0')}/${String(selectedDate.getMonth() + 1).padStart(2, '0')}/${selectedDate.getFullYear()}` : 'Fecha'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={selectedColor ? styles.filterBadgeActive : styles.filterBadge}
            onPress={() => setShowColorModal(true)}
          >
            <MaterialIcons name="color-lens" size={16} color={selectedColor ? '#FFF' : '#00B8D4'} style={{marginRight: 4}} />
            <Text style={selectedColor ? styles.filterTextActive : styles.filterText}>
              {selectedColor ? selectedColor : 'Color'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />

      {/* COLOR PICKER MODAL */}
      <Modal visible={showColorModal} transparent={true} animationType="fade">
        <TouchableWithoutFeedback onPress={() => setShowColorModal(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <Text style={styles.modalTitle}>Filtrar por Color</Text>
                
                <TouchableOpacity 
                  style={styles.modalOption}
                  onPress={() => { setSelectedColor(null); setShowColorModal(false); }}
                >
                  <Text style={[styles.modalOptionText, !selectedColor && styles.modalOptionActiveText]}>Todos los colores</Text>
                </TouchableOpacity>

                {uniqueColors.map(color => (
                  <TouchableOpacity 
                    key={color} 
                    style={styles.modalOption}
                    onPress={() => { setSelectedColor(color); setShowColorModal(false); }}
                  >
                    <Text style={[styles.modalOptionText, selectedColor === color && styles.modalOptionActiveText]}>{color}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* RAZA PICKER MODAL */}
      <Modal visible={showRazaModal} transparent={true} animationType="fade">
        <TouchableWithoutFeedback onPress={() => setShowRazaModal(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <Text style={styles.modalTitle}>Filtrar por Raza</Text>
                
                <TouchableOpacity 
                  style={styles.modalOption}
                  onPress={() => { setSelectedRaza(null); setShowRazaModal(false); }}
                >
                  <Text style={[styles.modalOptionText, !selectedRaza && styles.modalOptionActiveText]}>Todas las razas</Text>
                </TouchableOpacity>

                {uniqueRazas.map(raza => (
                  <TouchableOpacity 
                    key={raza} 
                    style={styles.modalOption}
                    onPress={() => { setSelectedRaza(raza); setShowRazaModal(false); }}
                  >
                    <Text style={[styles.modalOptionText, selectedRaza === raza && styles.modalOptionActiveText]}>{raza}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* DATE PICKER */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#00E5FF',
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    color: '#006064',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#00838F',
    fontSize: 16,
    marginTop: 5,
  },
  searchFilterContainer: {
    paddingHorizontal: 20,
    marginTop: -25,
    zIndex: 1,
  },
  searchBox: {
    backgroundColor: 'white',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  filtersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  filterBadge: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  filterBadgeActive: {
    flexDirection: 'row',
    backgroundColor: '#00B8D4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 2,
  },
  filterText: {
    color: '#00B8D4',
    fontWeight: 'bold',
  },
  filterTextActive: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  list: {
    padding: 15,
    paddingTop: 10,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  petImage: {
    width: 100,
    height: '100%',
    minHeight: 100,
    backgroundColor: '#E0F7FA',
  },
  infoContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00838F',
    marginBottom: 2,
  },
  description: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 5,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagText: {
    fontSize: 12,
    color: '#00B8D4',
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006064',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
  modalOptionActiveText: {
    color: '#00B8D4',
    fontWeight: 'bold',
  },
});

