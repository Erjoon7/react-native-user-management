import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';

export const UsersContext = createContext({
	users: [],
	loading: false,
	error: null,
	refreshUsers: async () => {},
	addUser: (_newUser) => {},
});

export function UsersProvider({ children }) {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const refreshUsers = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await fetch('https://jsonplaceholder.typicode.com/users');
			if (!response.ok) throw new Error('Failed to fetch users');
			const data = await response.json();
			setUsers(Array.isArray(data) ? data : []);
		} catch (err) {
			setError(err?.message || 'Unknown error');
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		refreshUsers();
	}, [refreshUsers]);

	const addUser = useCallback((newUser) => {
		// Create a local-only user with a negative id to avoid clash
		const localUser = {
			id: Date.now() * -1,
			name: newUser.name,
			email: newUser.email,
			company: { name: newUser.companyName || 'Local' },
			address: newUser.address || {},
			phone: newUser.phone || '',
			website: newUser.website || '',
		};
		setUsers((prev) => [localUser, ...prev]);
	}, []);

	const value = useMemo(() => ({ users, loading, error, refreshUsers, addUser }), [users, loading, error, refreshUsers, addUser]);

	return <UsersContext.Provider value={value}>{children}</UsersContext.Provider>;
}



