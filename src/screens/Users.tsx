import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Text, StyleSheet, FlatList, ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import UserCard from '../components/users/UserCard';
import { getRequest } from '../service/verbs';
import { USERS_URL } from '../service/url';

const Users: React.FC = () => {
    const [users, setUsers] = useState([])
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("")
    const getUsers = async () => {
        setPending(true);
        // try {
        //     const users = await axios.get("https://randomuser.me/api/")
        //     setUsers(users.data.results)
        //     console.log(users.data.results)
        // } catch (error) {
        //     console.log(error.response);
        //     setError(error.response.data.error)
        // }
        // finally { setPending(false) }
        getRequest(USERS_URL, { results: 5000 }).then((response) => {
            console.log("users", response)
            setUsers(response.data.results)
        })
            .catch((error) => {
                setError(error.response.data.error)
            })
            .finally(() => {
                setPending(false)
            })
    }
    useEffect(() => {
        getUsers()
    }, [])
    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            {
                pending ? (<ActivityIndicator size={'large'} color="gray" />) :
                    (<FlatList contentContainerStyle={{ flexGrow: 1 }} ListEmptyComponent={<View style={styles.errorContainer}>
                        <Text style={styles.title}>404</Text>
                        <Text style={styles.error}>{error}</Text>
                    </View>} keyExtractor={(item, index) => index.toString()} data={users} renderItem={({ item }) => (<UserCard user={item} />)} />)

            }
        </SafeAreaView>
    );
};

export default Users;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    errorContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",


    },
    title: {
        fontSize: 70,
        color: "red",
        fontWeight: "800",
    },
    error: {
        color: "red",
        fontSize: 18,
        margin: 20,
    }
});