import { StyleSheet } from 'react-native'
import { colors, fontSize, fontWeight } from '@/src/theme'

export const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    card: {
        width: '48%',
        backgroundColor: colors.surface,
        padding: 18,
        borderRadius: 25,
        marginBottom: 15,
        elevation: 15
    },
    cardPressed: {
        opacity: 0.7,
    },
    cardTitle: {
        color: colors.black,
        marginBottom: 8,
        textAlign: 'center'
    },
    cardValue: {
        fontSize: fontSize['5xl'],
        fontWeight: fontWeight.extrabold,
        color: '#4b68c0',
        textAlign: 'center'
    },
    iconTop: {
        alignSelf: 'center',
        marginBottom: 10,
    },
})
