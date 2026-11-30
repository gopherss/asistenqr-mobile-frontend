import { colors } from '@/src/theme'
import { Ionicons } from '@expo/vector-icons'
import { Pressable, Switch, Text, View } from 'react-native'
import { styles } from './EmpresaCard.styles'
import type { Empresa } from '@/src/store/empresaStore'

interface Props {
  item: Empresa
  onEdit: (item: Empresa) => void
  onToggleStatus: (item: Empresa) => void
}

const accentColors = ['#2563eb', '#16a34a', '#7c3aed', '#f59e0b', '#dc2626', '#0891b2']

const EmpresaCard = ({ item, onEdit, onToggleStatus }: Props) => {
  const colorIndex = item.id.charCodeAt(0) % accentColors.length
  const accent = accentColors[colorIndex]
  const empleadosPct = item.maxEmpleados > 0 ? (item._count.profiles / item.maxEmpleados) * 100 : 0

  return (
    <View style={styles.card}>
      <View style={[styles.topAccent, { backgroundColor: accent }]} />

      <View style={styles.body}>
        <View style={styles.nameRow}>
          <View style={[styles.iconCircle, { backgroundColor: accent + '15' }]}>
            <Ionicons name="business" size={18} color={accent} />
          </View>
          <View style={styles.nameBlock}>
            <Text style={styles.name} numberOfLines={1}>{item.nombre}</Text>
            {item.admin && (
              <Text style={styles.adminName} numberOfLines={1}>
                Admin: {item.admin.nombre} {item.admin.apellido}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Ionicons name="trending-up" size={16} color={colors.textTertiary} />
            <Text style={styles.statValue}>{item.maxEmpleados}</Text>
            <Text style={styles.statLabel}>cupo máx</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.stat}>
            <Ionicons name="calendar" size={16} color={colors.textTertiary} />
            <Text style={styles.statValue}>
              {new Date(item.createdAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
            </Text>
            <Text style={styles.statLabel}>creado</Text>
          </View>
        </View>

        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: `${Math.min(empleadosPct, 100)}%`, backgroundColor: accent }]} />
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            style={styles.editButton}
            onPress={() => onEdit(item)}
          >
            <Ionicons name="create-outline" size={20} color="#9ca3af" />
          </Pressable>
          <Switch
            value={item.activo}
            onValueChange={() => onToggleStatus(item)}
            trackColor={{ false: '#e5e7eb', true: '#bbf7d0' }}
            thumbColor={item.activo ? '#16a34a' : '#9ca3af'}
          />
        </View>
      </View>
    </View>
  )
}

export default EmpresaCard
