import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  Image,
  Modal,
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  ScrollView,
  SectionList,
  StatusBar,
  Switch,
  TouchableOpacity,
  StyleSheet
} from 'react-native';



// Definir tipo para o produto
interface Product {
  id: string;
  name: string;
  price: string;
  image?: string;
  oldPrice?: string;
}

export default function SupermarketScreen() {
  // Estados para os componentes
  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Dados para SectionList (produtos por categoria)
  const storeData = [
    {
      title: '🍎 Hortifruti',
      data: [
        { id: '1', name: 'Maçã Verde', price: 'R$ 8,99/kg', image: '🍏' },
        { id: '2', name: 'Banana Nanica', price: 'R$ 4,99/kg', image: '🍌' },
        { id: '3', name: 'Alface Crespa', price: 'R$ 2,49/un', image: '🥬' },
      ],
    },
    {
      title: '🥛 Laticínios',
      data: [
        { id: '4', name: 'Leite Integral', price: 'R$ 5,49', image: '🥛' },
        { id: '5', name: 'Queijo Mussarela', price: 'R$ 12,90', image: '🧀' },
        { id: '6', name: 'Iogurte Natural', price: 'R$ 3,99', image: '🥤' },
      ],
    },
    {
      title: '🍞 Padaria',
      data: [
        { id: '7', name: 'Pão Francês', price: 'R$ 0,90/un', image: '🥖' },
        { id: '8', name: 'Bolo de Chocolate', price: 'R$ 15,90', image: '🎂' },
      ],
    },
  ];

  // Dados para FlatList (ofertas especiais)
  const specialOffers: Product[] = [
    { id: '1', name: 'Café Premium 500g', price: 'R$ 18,90', oldPrice: 'R$ 24,90' },
    { id: '2', name: 'Azeite Extra Virgem', price: 'R$ 22,50', oldPrice: 'R$ 29,90' },
    { id: '3', name: 'Chocolate Belga', price: 'R$ 12,99', oldPrice: 'R$ 16,99' },
  ];

  // Simular carregamento
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  // Função do Alert - CORRIGIDA
  const showProductAlert = (product: Product) => {
    // COMPONENTE ALERT: Diálogo nativo do sistema
    Alert.alert(
      '🎉 Produto Adicionado!',
      `${product.name} foi adicionado ao carrinho!`,
      [
        { 
          text: 'Continuar Comprando', 
          style: 'cancel' 
        },
        { 
          text: 'Ver Carrinho', 
          onPress: () => console.log('Abrir carrinho') 
        }
      ]
    );
  };

  // Função do Modal - CORRIGIDA
  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  return (
    // COMPONENTE SAFEAREAVIEW: Garante conteúdo na área segura
    <SafeAreaView style={[styles.container, darkMode && styles.darkContainer]}>
      
      {/* COMPONENTE STATUSBAR: Controla a barra de status */}
      <StatusBar 
        backgroundColor={darkMode ? "#1a1a1a" : "#2E8B57"} 
        barStyle={darkMode ? "light-content" : "light-content"} 
      />

      {/* HEADER DA LOJA */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛒 SuperMarket</Text>
        
        {/* COMPONENTE SWITCH: Alternar modo escuro */}
        <View style={styles.switchContainer}>
          <Text style={styles.switchText}>Modo Escuro</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#767577', true: '#4CAF50' }}
            thumbColor={darkMode ? '#f4f3f4' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* BARRA DE PESQUISA */}
      <View style={styles.searchContainer}>
        {/* COMPONENTE TEXTINPUT: Campo de busca */}
        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Buscar produtos..."
          placeholderTextColor="#999"
          value={searchText}
          onChangeText={setSearchText}
        />
        
        {/* COMPONENTE BUTTON: Botão de filtro */}
        <Button
          title="Filtrar"
          onPress={() => Alert.alert('Filtros', 'Funcionalidade de filtro em desenvolvimento!')}
          color="#2E8B57"
        />
      </View>

      {/* COMPONENTE SCROLLVIEW: Área principal rolável */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {loading ? (
          // COMPONENTE ACTIVITYINDICATOR: Tela de carregamento
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#2E8B57" />
            <Text style={styles.loadingText}>Carregando produtos...</Text>
          </View>
        ) : (
          <>
            {/* SEÇÃO: OFERTAS ESPECIAIS */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔥 Ofertas Especiais</Text>
              
              {/* COMPONENTE FLATLIST: Lista horizontal de ofertas */}
              <FlatList
                horizontal
                data={specialOffers}
                keyExtractor={item => item.id}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                  
                  <TouchableOpacity 
                    style={styles.offerCard}
                    onPress={() => openProductModal(item)}
                  >
                    <View style={styles.offerBadge}>
                      <Text style={styles.offerBadgeText}>OFERTA</Text>
                    </View>
                    <Text style={styles.offerName}>{item.name}</Text>
                    <Text style={styles.offerPrice}>{item.price}</Text>
                    <Text style={styles.offerOldPrice}>{item.oldPrice}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            {/* SEÇÃO: CATEGORIAS DE PRODUTOS */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🛍️ Nossos Produtos</Text>
              
              {/* COMPONENTE SECTIONLIST: Lista seccionada por categorias */}
              <SectionList
                sections={storeData}
                keyExtractor={item => item.id}
                renderSectionHeader={({ section: { title } }) => (
                  <Text style={styles.categoryHeader}>{title}</Text>
                )}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.productCard}
                    onPress={() => showProductAlert(item)}
                  >
                    <Text style={styles.productEmoji}>{item.image}</Text>
                    <View style={styles.productInfo}>
                      <Text style={styles.productName}>{item.name}</Text>
                      <Text style={styles.productPrice}>{item.price}</Text>
                    </View>
                    <Button
                      title="+"
                      onPress={() => showProductAlert(item)}
                      color="#2E8B57"
                    />
                  </TouchableOpacity>
                )}
                scrollEnabled={false}
              />
            </View>

            {/* BOTÃO DO CARRINHO */}
            <TouchableOpacity 
              style={styles.cartButton}
              onPress={() => {
                // COMPONENTE ALERT: Confirmação do pedido
                Alert.alert(
                  '📦 Finalizar Pedido',
                  'Deseja finalizar seu pedido?',
                  [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Finalizar', onPress: () => console.log('Pedido finalizado') }
                  ]
                );
              }}
            >
              <Text style={styles.cartButtonText}>🛒 Ver Carrinho (3 itens)</Text>
            </TouchableOpacity>
          </>
        )}

      </ScrollView>

      {/* COMPONENTE MODAL: Detalhes do produto - CORRIGIDO */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Detalhes do Produto</Text>
            
            {/* VERIFICAÇÃO para evitar erro quando selectedProduct é null */}
            {selectedProduct ? (
              <>
                {/* COMPONENTE IMAGE: Imagem do produto (usando emoji como placeholder) */}
                <View style={styles.productImage}>
                  <Text style={styles.productImageEmoji}>📦</Text>
                </View>
                
                <Text style={styles.modalProductName}>{selectedProduct.name}</Text>
                <Text style={styles.modalProductPrice}>{selectedProduct.price}</Text>
                
                <View style={styles.modalButtons}>
                  <Button
                    title="Adicionar ao Carrinho"
                    onPress={() => {
                      showProductAlert(selectedProduct);
                      setModalVisible(false);
                    }}
                    color="#2E8B57"
                  />
                  <Button
                    title="Fechar"
                    onPress={() => setModalVisible(false)}
                    color="#666"
                  />
                </View>
              </>
            ) : (
              <Text>Produto não encontrado</Text>
            )}
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // COMPONENTE VIEW: Container principal
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  darkContainer: {
    backgroundColor: '#1a1a1a',
  },
  header: {
    backgroundColor: '#2E8B57',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchText: {
    color: 'white',
    marginRight: 8,
    fontSize: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  // COMPONENTE TEXTINPUT: Estilo do campo de busca
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 16,
    marginBottom: 12,
    color: '#333',
  },
  offerCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    margin: 8,
    width: 150,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  offerBadge: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 8,
  },
  offerBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  offerName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  offerPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E8B57',
  },
  offerOldPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  categoryHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    backgroundColor: '#e8f5e8',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
    color: '#2E8B57',
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 4,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  productEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  productPrice: {
    fontSize: 12,
    color: '#2E8B57',
    fontWeight: 'bold',
  },
  cartButton: {
    backgroundColor: '#2E8B57',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  productImage: {
    width: 100,
    height: 100,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  productImageEmoji: {
    fontSize: 40,
  },
  modalProductName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalProductPrice: {
    fontSize: 18,
    color: '#2E8B57',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  modalButtons: {
    width: '100%',
    gap: 8,
  },
});