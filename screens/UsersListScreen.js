import React, { useContext, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { UsersContext } from '../context/UsersContext';

export default function UsersListScreen({ navigation }) {
	const { users, loading, error, refreshUsers } = useContext(UsersContext);
	const [query, setQuery] = useState('');

	const filteredUsers = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return users;
		return users.filter((u) =>
			(u?.name || '').toLowerCase().includes(q) || (u?.email || '').toLowerCase().includes(q)
		);
	}, [users, query]);

	const renderItem = ({ item }) => (
		<Pressable style={styles.item} onPress={() => navigation.navigate('UserDetails', { user: item })}>
			<Text style={styles.name}>{item.name}</Text>
			<Text style={styles.sub}>{item.email}</Text>
			<Text style={styles.sub}>{item?.company?.name}</Text>
		</Pressable>
	);

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.header}>
				<TextInput
					value={query}
					onChangeText={setQuery}
					placeholder="Search by name or email"
					style={styles.search}
				/>
				<Pressable style={styles.addButton} onPress={() => navigation.navigate('AddUser')}>
					<Text style={styles.addButtonText}>+ Add</Text>
				</Pressable>
			</View>

			{loading && (
				<View style={styles.center}> 
					<ActivityIndicator />
				</View>
			)}
			{!loading && error && (
				<View style={styles.center}> 
					<Text>{error}</Text>
					<Pressable onPress={refreshUsers} style={styles.retry}><Text style={styles.retryText}>Retry</Text></Pressable>
				</View>
			)}
			{!loading && !error && (
				<FlatList
					data={filteredUsers}
					keyExtractor={(item) => String(item.id)}
					renderItem={renderItem}
					ItemSeparatorComponent={() => <View style={styles.sep} />}
					contentContainerStyle={filteredUsers.length === 0 ? styles.center : undefined}
					ListEmptyComponent={<Text>No users found.</Text>}
				/>
			)}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#fff' },
	header: { flexDirection: 'row', gap: 8, padding: 12 },
	search: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12, height: 40 },
	addButton: { marginLeft: 8, backgroundColor: '#007AFF', paddingHorizontal: 12, borderRadius: 8, justifyContent: 'center' },
	addButtonText: { color: '#fff', fontWeight: '600' },
	item: { padding: 12 },
	name: { fontSize: 16, fontWeight: '700' },
	sub: { color: '#555', marginTop: 2 },
	sep: { height: 1, backgroundColor: '#eee' },
	center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
	retry: { marginTop: 8, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#eee', borderRadius: 6 },
	retryText: { color: '#333' },
});



