import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, FlatList } from 'react-native';
import { Card, Title, Paragraph, Button, ActivityIndicator, Divider } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { useAccounts } from '../hooks/useAccounts';
import { formatAccountNumber } from '../utils/format';

const CardScreen = ({ navigation }) => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const { fetchCards, blockCard, unblockCard } = useAccounts();

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = async () => {
    setLoading(true);
    try {
      const cardsData = await fetchCards();
      setCards(Array.isArray(cardsData) ? cardsData : []);
    } catch (error) {
      Alert.alert('Error', 'Failed to load cards');
    } finally {
      setLoading(false);
    }
  };

  const handleBlockCard = async (cardId) => {
    Alert.alert(
      'Block Card',
      'Are you sure you want to block this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Block',
          onPress: async () => {
            try {
              await blockCard(cardId);
              Alert.alert('Success', 'Card blocked successfully');
              loadCards();
            } catch (error) {
              Alert.alert('Error', 'Failed to block card');
            }
          },
        },
      ]
    );
  };

  const handleUnblockCard = async (cardId) => {
    Alert.alert(
      'Unblock Card',
      'Are you sure you want to unblock this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unblock',
          onPress: async () => {
            try {
              await unblockCard(cardId);
              Alert.alert('Success', 'Card unblocked successfully');
              loadCards();
            } catch (error) {
              Alert.alert('Error', 'Failed to unblock card');
            }
          },
        },
      ]
    );
  };

  const handleRequestNewCard = () => {
    Alert.alert(
      'Request New Card',
      'This will initiate a request for a new card. A fee may apply.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Request',
          onPress: () => {
            Alert.alert('Success', 'New card request submitted successfully');
          },
        },
      ]
    );
  };

  const renderCardItem = ({ item }) => (
    <Card style={styles.cardItem}>
      <Card.Content>
        <Title style={styles.cardTitle}>{item.cardType || 'Debit Card'}</Title>
        <Paragraph style={styles.cardNumber}>
          {formatAccountNumber(item.cardNumber)}
        </Paragraph>
        <Paragraph style={styles.cardStatus}>
          Status: <Paragraph style={item.status === 'active' ? styles.activeStatus : styles.blockedStatus}>
            {item.status?.toUpperCase() || 'ACTIVE'}
          </Paragraph>
        </Paragraph>
        <Divider style={styles.divider} />
        <View style={styles.cardActions}>
          {item.status === 'active' ? (
            <Button 
              mode="outlined" 
              onPress={() => handleBlockCard(item.id)}
              style={styles.actionButton}
            >
              Block
            </Button>
          ) : (
            <Button 
              mode="contained" 
              onPress={() => handleUnblockCard(item.id)}
              style={styles.actionButton}
            >
              Unblock
            </Button>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
        <Paragraph>Loading cards...</Paragraph>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        renderItem={renderCardItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Title>No Cards Found</Title>
              <Paragraph>You don't have any cards yet.</Paragraph>
            </Card.Content>
          </Card>
        }
      />
      
      <CustomButton
        mode="contained"
        onPress={handleRequestNewCard}
        style={styles.requestButton}
      >
        Request New Card
      </CustomButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 16,
  },
  cardItem: {
    marginVertical: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardNumber: {
    fontSize: 16,
    marginVertical: 8,
    color: '#666',
  },
  cardStatus: {
    fontSize: 14,
  },
  activeStatus: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  blockedStatus: {
    color: '#c62828',
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 12,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    minWidth: 100,
  },
  emptyCard: {
    marginVertical: 16,
  },
  requestButton: {
    margin: 16,
  },
});

export default CardScreen;