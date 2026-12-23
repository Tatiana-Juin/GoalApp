import { AppButton } from '@/components/AppButton';
import { ThemedText } from '@/components/themed-text';
import { formStyles } from '@/constants/form-styles';
import { layoutStyles } from '@/constants/layout-styles';
import { ActionColors, FontSizes, FontWeights, Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { SubObjective } from '@/types/goal';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

type SubObjectiveListProps = {
  subObjectives: SubObjective[];
  editingSubObjectiveId: string | null;
  editedSubObjectiveName: string;
  onEditedNameChange: (name: string) => void;
  onToggle: (subObjectiveId: string) => void;
  onStartEditing: (subObjectiveId: string, name: string) => void;
  onUpdate: () => void;
  onCancelEditing: () => void;
  onDelete: (subObjectiveId: string, name: string) => void;
};

export default function SubObjectiveList({
  subObjectives,
  editingSubObjectiveId,
  editedSubObjectiveName,
  onEditedNameChange,
  onToggle,
  onStartEditing,
  onUpdate,
  onCancelEditing,
  onDelete,
}: SubObjectiveListProps) {
  const theme = useTheme();

  return (
    <>
      <ThemedText type="subtitle" style={styles.sectionTitle}>
        Sous-objectifs
      </ThemedText>
    {/* si on a pas de sous objectives */}
      {subObjectives.length === 0 ? (
        <ThemedText themeColor="textSecondary">
          Aucun sous-objectif pour le moment.
        </ThemedText>
      ) : (
        // affichage des sous objectifs 
        subObjectives.map((subObjective) => (
          <View
            key={subObjective.id}
            style={[
              styles.subObjectiveRow,
              { borderBottomColor: theme.backgroundElement },
            ]}
          >
            {/* POUR LA MODIFICATION */}
            {editingSubObjectiveId === subObjective.id ? (
              <>
                <TextInput
                  value={editedSubObjectiveName}
                  onChangeText={onEditedNameChange}
                  accessibilityLabel="Modifier le nom du sous-objectif"
                  style={[
                    layoutStyles.flexFill,
                    formStyles.inputBase,
                    styles.input,
                    {
                      color: theme.text,
                      borderColor: theme.backgroundElement,
                    },
                  ]}
                />
                <AppButton
                  title="modifier"
                  variant="danger"
                  onPress={onUpdate}
                  style={formStyles.actionButton}
                />
                <AppButton
                  title="annuler"
                  variant="secondary"
                  onPress={onCancelEditing}
                  style={formStyles.actionButton}
                />
              </>
            ) : (
              <>
              {/* POUR LA CASE A COCHER*/}
                <Pressable
                  style={[
                    styles.checkbox,
                    subObjective.completed && styles.checkboxCompleted,
                  ]}
                  onPress={() => onToggle(subObjective.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: subObjective.completed }}
                >
                  {subObjective.completed && (
                    <ThemedText style={styles.checkmark}>✓</ThemedText>
                  )}
                </Pressable>
                <ThemedText
                  style={[
                    layoutStyles.flexFill,
                    styles.subObjectiveName,
                    subObjective.completed && styles.completedText,
                  ]}
                >
                  {subObjective.name}
                </ThemedText>
                <Pressable
                  onPress={() => onStartEditing(subObjective.id, subObjective.name)}
                  style={[
                    styles.subObjectiveIconButton,
                    styles.editSubObjectiveButton,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Modifier le sous-objectif"
                >
                  <SymbolView
                    name={{ ios: 'pencil', android: 'edit', web: 'edit' }}
                    size={20}
                    tintColor={ActionColors.onAction}
                  />
                </Pressable>
                {/* POUR LA SUPPRESSION  */}
                <Pressable
                  onPress={() => onDelete(subObjective.id, subObjective.name)}
                  style={[
                    styles.subObjectiveIconButton,
                    styles.deleteSubObjectiveButton,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Supprimer le sous-objectif"
                >
                  <SymbolView
                    name={{ ios: 'trash', android: 'delete', web: 'delete' }}
                    size={20}
                    tintColor={ActionColors.onAction}
                  />
                </Pressable>
              </>
            )}
          </View>
        ))
      )}
    </>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: FontSizes.sectionTitle,
    lineHeight: 32,
    marginBottom: Spacing.one,
  },
  input: {
    minHeight: 48,
    paddingHorizontal: Spacing.three,
  },
  subObjectiveIconButton: {
    width: 44,
    height: 44,
    borderRadius: Radii.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editSubObjectiveButton: {
    backgroundColor: ActionColors.secondary,
  },
  deleteSubObjectiveButton: {
    backgroundColor: ActionColors.danger,
  },
  subObjectiveRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderBottomWidth: 1,
    paddingVertical: Spacing.two,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: ActionColors.primary,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: ActionColors.primary,
  },
  checkmark: {
    color: ActionColors.onAction,
    fontSize: FontSizes.largeBody,
    lineHeight: 21,
    fontWeight: FontWeights.bold,
  },
  subObjectiveName: {
    fontSize: FontSizes.body,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.65,
  },
});
