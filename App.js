import React, { useState, useEffect } from 'react'; // Importa React, useState, useEffect
import { SafeAreaView, StyleSheet, FlatList, Text, View, Image, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';

// Importa le dipendenze di React Navigation
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';


const API_KEY = `3476212f88a74a70bd1f2bccf521c701`;
const BASE_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

function NewsListScreen({ navigation }) { 
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('general');

  const fetchNews = async (category) => { // Aggiorna per usare la categoria
    try {
      const response = await fetch(`${BASE_URL}&category=${category}`);
      const json = await response.json();
      setArticles(json.articles);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNews(category);
  }, [category]); // Ricarica le notizie ogni volta che 'category' cambia

  const renderItem = ({ item }) => (
    <TouchableOpacity
      // L'oggetto 'navigation' adesso è disponibile grazie alle props
      onPress={() => navigation.navigate('NewsDetail', { article: item })}
      style={styles.articleContainer}
    >
      <Image source={{ uri: item.urlToImage}} style={styles.articleImage} />
      <View style={styles.articleContent}>
        <Text style={styles.articleTitle}>{item.title}</Text>
        <Text style={styles.articleDescription}>{item.description ? item.description : 'Nessuna descrizione disponibile'}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Caricamento notizie...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryMenu}>
        {['general', 'business', 'entertainment', 'health', 'science', 'sports', 'technology'].map((cat) => (
          <TouchableOpacity 
            key={cat} 
            style={[
              styles.categoryButton,
              category === cat ? styles.activeCategoryButton : null,
            ]} 
            onPress={() => {
              setCategory(cat);
              setLoading(true); // Mostra il caricamento quando si cambia categoria
            }}
          >
            <Text style={[
              styles.categoryText,
               category === cat ? styles.activeCategoryText : null]}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={articles}
        // Usa una chiave più robusta, come l'indice se url non è univoco, ma item.url va bene
        keyExtractor={(item) => item.url} 
        renderItem={renderItem}
        />
    </SafeAreaView>
  );
}

// -----------------------------------------------------------------------
// Componente 2: Schermata dei Dettagli delle Notizie
// -----------------------------------------------------------------------
// Nota: Rinomino la tua 'NewsDetailsScrenn' in 'NewsDetailsScreen' per correggerla
const NewsDetailsScreen = ({ route }) => {
  const { article } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView> {/* Uso ScrollView qui per visualizzare tutto il contenuto */}
        <Image 
          source={{ uri: article.urlToImage}} 
          style={styles.detailImage} 
        />
        <View style={styles.detailContent}>
          <Text style={styles.detailTitle}>{article.title}</Text>
          <Text style={styles.detailDescription}>{article.content}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// -----------------------------------------------------------------------
// Componente 3: Componente principale di Navigazione (l'unica e vera App)
// -----------------------------------------------------------------------
const Stack = createStackNavigator();

export default function App() { // <--- Questa è l'unica 'App' che viene esportata
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="NewsList">
        {/* Usiamo i componenti definiti sopra come Schermate */}
        <Stack.Screen name="NewsList" component={NewsListScreen} options={{ title: 'Notizie' }} />
        <Stack.Screen name="NewsDetail" component={NewsDetailsScreen} options={{ title: 'Dettaglio Notizie' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// -----------------------------------------------------------------------
// Stili
// -----------------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // Rimosso il padding dal container principale per un layout a schermo intero
  },
  loadingContainer: { // Nuovo stile per il loading
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  categoryMenu: {
    marginBottom: 10,
    paddingHorizontal: 10, // Aggiunto padding orizzontale
  },
  categoryButton: {
    padding: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  activeCategoryButton: {
    backgroundColor: '#007bff',
  },
  categoryText: {
    color: '#000',
  },
  activeCategoryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  articleImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 10,
  },
  articleContent: {
    flex: 1,
    paddingRight: 10, // Aggiunto padding destro
    justifyContent: 'center',
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  articleDescription: {
    fontSize: 13,
    color: '#555',
  },
  detailImage: {
    width: '100%',
    height: 250, // Aumentato un po' l'altezza
    resizeMode: 'cover',
  },
  detailContent: {
    padding: 15,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detailDescription: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#555',
  },
});