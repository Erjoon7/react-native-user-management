import React, { useContext, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { UsersContext } from '../context/UsersContext';

export default function AddUserScreen({ navigation }) {
	const { addUser } = useContext(UsersContext);
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [companyName, setCompanyName] = useState('');
	const [phone, setPhone] = useState('');
	const [website, setWebsite] = useState('');

	const onSubmit = () => {
		const trimmedName = name.trim();
		const trimmedEmail = email.trim();
		if (!trimmedName) {
			Alert.alert('Validation', 'Name is required');
			return;
		}
		if (!trimmedEmail) {
			Alert.alert('Validation', 'Email is required');
			return;
		}
		addUser({ name: trimmedName, email: trimmedEmail, companyName, phone, website });
		navigation.goBack();
	};

	return (
		<SafeAreaView style={styles.container}>
			<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
				<ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
					<Text style={styles.title}>Add New User</Text>
					<View style={styles.field}> 
						<Text style={styles.label}>Name *</Text>
						<TextInput value={name} onChangeText={setName} placeholder="John Doe" style={styles.input} />
					</View>
					<View style={styles.field}> 
						<Text style={styles.label}>Email *</Text>
						<TextInput value={email} onChangeText={setEmail} placeholder="john@example.com" keyboardType="email-address" autoCapitalize="none" style={styles.input} />
					</View>
					<View style={styles.field}> 
						<Text style={styles.label}>Company</Text>
						<TextInput value={companyName} onChangeText={setCompanyName} placeholder="Acme Inc." style={styles.input} />
					</View>
					<View style={styles.field}> 
						<Text style={styles.label}>Phone</Text>
						<TextInput value={phone} onChangeText={setPhone} placeholder="123-456" keyboardType="phone-pad" style={styles.input} />
					</View>
					<View style={styles.field}> 
						<Text style={styles.label}>Website</Text>
						<TextInput value={website} onChangeText={setWebsite} placeholder="example.com" autoCapitalize="none" style={styles.input} />
					</View>
					<Pressable style={styles.submit} onPress={onSubmit}>
						<Text style={styles.submitText}>Add User</Text>
					</Pressable>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#fff' },
	content: { padding: 16 },
	title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
	field: { marginTop: 12 },
	label: { marginBottom: 6, color: '#555' },
	input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12, height: 40 },
	submit: { marginTop: 20, backgroundColor: '#007AFF', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
	submitText: { color: '#fff', fontWeight: '700' },
});



