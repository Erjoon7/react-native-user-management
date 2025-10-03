import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function UserDetailsScreen({ route }) {
	const { user } = route.params || {};
	if (!user) {
		return (
			<SafeAreaView style={styles.container}> 
				<View style={styles.center}><Text>User not found.</Text></View>
			</SafeAreaView>
		);
	}

	const address = user.address || {};
	const addressLine = [address.street, address.suite, address.city, address.zipcode].filter(Boolean).join(', ');

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView contentContainerStyle={styles.content}>
				<Text style={styles.name}>{user.name}</Text>
				<Text style={styles.label}>Email</Text>
				<Text style={styles.value}>{user.email}</Text>

				<Text style={styles.label}>Phone</Text>
				<Text style={styles.value}>{user.phone || '-'}</Text>

				<Text style={styles.label}>Website</Text>
				<Text style={styles.value}>{user.website || '-'}</Text>

				<Text style={styles.label}>Company</Text>
				<Text style={styles.value}>{user?.company?.name || '-'}</Text>

				<Text style={styles.label}>Address</Text>
				<Text style={styles.value}>{addressLine || '-'}</Text>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#fff' },
	content: { padding: 16 },
	center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
	name: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
	label: { marginTop: 12, color: '#666', textTransform: 'uppercase', fontSize: 12, fontWeight: '700' },
	value: { marginTop: 4, fontSize: 16 },
});



