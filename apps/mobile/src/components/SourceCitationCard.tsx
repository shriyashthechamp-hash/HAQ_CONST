import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing, Radius } from '../theme/spacing';
import { KnowledgeSourceCitation } from '@haq/shared';
import { HapticFeedback } from '../services/haptics';

interface Props {
  citation: KnowledgeSourceCitation;
}

/**
 * Swiss Editorial Verified Statutory Source Citation Card.
 * Displays only real backend-verified metadata: authority level,
 * statutory provision, verification date, excerpt, and official URL.
 * Never fabricates verification dates or government links.
 */
export const SourceCitationCard: React.FC<Props> = ({ citation }) => {
  const [expanded, setExpanded] = useState<boolean>(false);

  const handleOpenSource = () => {
    if (citation.url) {
      HapticFeedback.lightTap();
      Linking.openURL(citation.url).catch((err) =>
        console.warn('Could not open external URL:', err)
      );
    }
  };

  const handleToggleExpand = () => {
    HapticFeedback.selection();
    setExpanded((prev) => !prev);
  };

  const formatAuthority = (level?: KnowledgeSourceCitation['authorityLevel']) => {
    switch (level) {
      case 'CENTRAL_ACT':
        return 'Central Statute';
      case 'STATE_RULES':
        return 'Maharashtra Rules';
      case 'STATUTORY_BOARD':
        return 'MAHABOCW Board';
      case 'DISTRICT_OFFICE':
        return 'District Labour Office';
      default:
        return 'MAHABOCW VERIFIED';
    }
  };

  const hasExtraMeta = Boolean(citation.statutoryProvision || citation.verifiedAt);

  return (
    <View style={styles.card}>
      <View style={styles.badgeRow}>
        <View style={styles.badge}>
          <Ionicons name="shield-checkmark" size={11} color={Colors.success} style={{ marginRight: 4 }} />
          <Text style={styles.badgeText}>{formatAuthority(citation.authorityLevel)}</Text>
        </View>
        <Text style={styles.sourceId}>{citation.sourceId}</Text>
      </View>

      <Text style={styles.title}>{citation.title}</Text>
      <Text style={styles.excerpt} numberOfLines={expanded ? undefined : 3}>
        {citation.excerpt}
      </Text>

      {hasExtraMeta && expanded && (
        <View style={styles.metaPanel}>
          {citation.statutoryProvision ? (
            <View style={styles.metaRow}>
              <Ionicons name="book-outline" size={12} color={Colors.inkNavy} style={{ marginTop: 2 }} />
              <Text style={styles.metaText}>{citation.statutoryProvision}</Text>
            </View>
          ) : null}
          {citation.verifiedAt ? (
            <View style={styles.metaRow}>
              <Ionicons name="checkmark-done-outline" size={12} color={Colors.mutedSage} style={{ marginTop: 2 }} />
              <Text style={styles.metaText}>Verified: {citation.verifiedAt}</Text>
            </View>
          ) : null}
        </View>
      )}

      <View style={styles.footerRow}>
        {citation.url ? (
          <TouchableOpacity
            onPress={handleOpenSource}
            style={styles.linkButton}
            accessibilityRole="link"
            accessibilityLabel={`Open official source: ${citation.title}`}
            hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
            activeOpacity={0.8}
          >
            <Text style={styles.linkText}>अधिकृत शासन नियम पहा (Official)</Text>
            <Ionicons name="open-outline" size={12} color={Colors.inkNavy} style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        ) : null}

        {hasExtraMeta && (
          <TouchableOpacity
            onPress={handleToggleExpand}
            style={styles.expandButton}
            accessibilityRole="button"
            accessibilityState={{ expanded }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.expandText}>{expanded ? 'Less' : 'Provenance'}</Text>
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={13}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.pureWhite,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.stone,
    marginVertical: Spacing.xs,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.sageSurface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: Colors.sageBorder,
  },
  badgeText: {
    ...Typography.meta,
    fontSize: 9.5,
    fontWeight: '700',
    color: Colors.success,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  sourceId: {
    ...Typography.meta,
    fontSize: 10,
    color: Colors.textMuted,
  },
  title: {
    ...Typography.cardTitle,
    fontSize: 14,
    color: Colors.inkNavy,
    marginBottom: 4,
  },
  excerpt: {
    ...Typography.bodySecondary,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  metaPanel: {
    backgroundColor: Colors.warmPaper,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.stone,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    gap: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  metaText: {
    ...Typography.meta,
    fontSize: 11,
    lineHeight: 16,
    color: Colors.inkNavy,
    flex: 1,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.xs,
    backgroundColor: Colors.warmPaper,
    borderWidth: 1,
    borderColor: Colors.stone,
  },
  linkText: {
    ...Typography.badgeText,
    fontSize: 11,
    color: Colors.inkNavy,
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingVertical: 6,
    paddingHorizontal: Spacing.xs,
  },
  expandText: {
    ...Typography.meta,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
