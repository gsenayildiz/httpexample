import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { fullName, fullAddress } from '../../utils/functions';


const UserCard = ({ user }) => {
    return (
        <View style={styles.container}>
            <View>
                <Image style={styles.image} source={{ uri: user.picture.large }} />

            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{fullName(user?.name.first, user?.name.last, user?.name.title)}</Text>
                <Text style={styles.sub}>{user.email}</Text >
                <Text style={styles.sub}>{user.cell}</Text>
                <Text style={styles.sub}>{fullAddress(user.location?.postcode, user.location?.state)}</Text>
                <Text style={styles.sub}>{user.dob?.date}</Text>

            </View>
        </View>
    )
}

export default UserCard;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "white",
        marginVertical: 5,
    },
    image: {
        width: 140,
        height: 140,
        resizeMode: "contain",
        borderRadius: 5,
        marginHorizontal: 5,
    },
    infoContainer: {
        padding: 5,
    },
    name: {
        fontSize: 18,
        fontWeight: "800",
        color: "black",

    },
    sub: {
        fontSize: 16,
        color: "gray",
        marginVertical: 5,

    }
})