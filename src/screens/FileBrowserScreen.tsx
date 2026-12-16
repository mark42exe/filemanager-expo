import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { GlassCircle, GlassPill, GlassChip, GlassCard, GlassBackButton, OutlinedFileCard, washPanel } from '../components/GlassComponents';
import { Colors, Typography, Spacing, BorderRadius, Candy, CardTones, Motion, Feel } from '../theme';
import * as Haptics from 'expo-haptics';

interface FileItem {
  uri: string;
  name: string;
  path: string;
  size: number;
  lastModified: number;
  isDirectory: boolean;
  mimeType?: string;
}

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
};

const formatDate = (timestamp: number): string => {
  return new Date(timestamp).toLocaleDateString();
};

const getIconForFile = (item: FileItem) => {
  if (item.isDirectory) return <MaterialIcons name="folder" size={28} color={Candy.Sky} />;
  if (item.mimeType?.startsWith('image/')) return <MaterialIcons name="image" size={28} color={Candy.Mint} />;
  if (item.mimeType?.startsWith('video/')) return <MaterialIcons name="videocam" size={28} color={Candy.Grape} />;
  if (item.mimeType?.startsWith('audio/')) return <MaterialIcons name="music-note" size={28} color={Candy.Bubblegum} />;
  if (item.mimeType === 'application/pdf') return <MaterialIcons name="picture-as-pdf" size={28} color={Candy.Tomato} />;
  return <MaterialIcons name="insert-drive-file" size={28} color={Candy.Slate} />;
};

const getMimeType = (name: string): string => {
  const ext = name.split('.').pop()?.toLowerCase();
  const mimeTypes: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    mp4: 'video/mp4',
    mov: 'video/quicktime',
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    txt: 'text/plain',
    zip: 'application/zip',
  };
  return mimeTypes[ext || ''] || 'application/octet-stream';
};

export const FileBrowserScreen = () => {
  const [currentPath, setCurrentPath] = useState<string>(FileSystem.documentDirectory || '');
  const [items, setItems] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showSelection, setShowSelection] = useState(false);
  const [sortType, setSortType] = useState<'name' | 'size' | 'date' | 'type'>('name');
  const [sortAscending, setSortAscending] = useState(true);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadDirectory = useCallback(async (path: string) => {
    setLoading(true);
    try {
      const dirInfo = await FileSystem.getInfoAsync(path);
      if (!dirInfo.exists || !dirInfo.isDirectory) {
        setItems([]);
        return;
      }

      const files = await FileSystem.readDirectoryAsync(path);
      const fileItems: FileItem[] = [];

      for (const file of files) {
        if (file.startsWith('.')) continue;
        const fullPath = `${path}${file}`;
        try {
          const info = await FileSystem.getInfoAsync(fullPath);
          if (info.exists) {
            fileItems.push({
              uri: info.uri || fullPath,
              name: file,
              path: fullPath,
              size: info.size || 0,
              lastModified: info.modificationTime || 0,
              isDirectory: info.isDirectory || false,
              mimeType: info.isDirectory ? undefined : getMimeType(file),
            });
          }
        } catch (e) {
          // Skip files we can't read
        }
      }

      fileItems.sort((a, b) => {
        if (a.isDirectory && !b.isDirectory) return -1;
        if (!a.isDirectory && b.isDirectory) return 1;
        let cmp = 0;
        switch (sortType) {
          case 'name': cmp = a.name.localeCompare(b.name); break;
          case 'size': cmp = a.size - b.size; break;
          case 'date': cmp = a.lastModified - b.lastModified; break;
          case 'type': cmp = (a.mimeType || '').localeCompare(b.mimeType || ''); break;
        }
        return sortAscending ? cmp : -cmp;
      });

      setItems(fileItems);
    } catch (e) {
      console.error('Failed to load directory:', e);
      setItems([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [sortType, sortAscending]);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      loadDirectory(currentPath);
      return;
    }
    setLoading(true);
    try {
      // Simple search in current directory
      const results = items.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
      setItems(results);
    } finally {
      setLoading(false);
    }
  }, [currentPath, items, loadDirectory]);

  useEffect(() => {
    loadDirectory(currentPath);
  }, [currentPath, loadDirectory]);

  const navigateTo = (item: FileItem) => {
    if (item.isDirectory) {
      setCurrentPath(item.path);
      setSelectedItems(new Set());
      setShowSelection(false);
    } else {
      // Handle file opening
      Haptics.impactAsync(Feel.Tap);
    }
  };

  const navigateUp = () => {
    if (currentPath === FileSystem.documentDirectory) return;
    const parent = currentPath.split('/').slice(0, -2).join('/') + '/';
    setCurrentPath(parent);
    setSelectedItems(new Set());
    setShowSelection(false);
  };

  const toggleSelection = (item: FileItem) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(item.path)) {
      newSelected.delete(item.path);
    } else {
      newSelected.add(item.path);
    }
    setSelectedItems(newSelected);
    setShowSelection(newSelected.size > 0);
    Haptics.impactAsync(Feel.Tick);
  };

  const selectAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
      setShowSelection(false);
    } else {
      setSelectedItems(new Set(items.map(i => i.path)));
      setShowSelection(true);
    }
    Haptics.impactAsync(Feel.Tap);
  };

  const handleSortChange = (type: 'name' | 'size' | 'date' | 'type') => {
    if (sortType === type) {
      setSortAscending(!sortAscending);
    } else {
      setSortType(type);
      setSortAscending(true);
    }
    setShowSortMenu(false);
    Haptics.impactAsync(Feel.Tick);
  };

  const renderItem = ({ item }: { item: FileItem }) => {
    const isSelected = selectedItems.has(item.path);
    return (
      <OutlinedFileCard
        name={item.name}
        size={item.isDirectory ? '' : formatSize(item.size)}
        date={formatDate(item.lastModified)}
        icon={getIconForFile(item)}
        onPress={() => {
          if (showSelection) {
            toggleSelection(item);
          } else {
            navigateTo(item);
          }
        }}
        onLongPress={() => {
          if (!showSelection) {
            toggleSelection(item);
            Haptics.impactAsync(Feel.Press);
          }
        }}
        selected={isSelected}
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          {currentPath !== FileSystem.documentDirectory ? (
            <GlassBackButton onPress={navigateUp} />
          ) : (
            <View style={{ width: 44 }} />
          )}
        </View>
        <View style={styles.topBarCenter}>
          {showSelection ? (
            <Text style={Typography.Title}>{selectedItems.size} selected</Text>
          ) : currentPath !== FileSystem.documentDirectory ? (
            <Text style={Typography.Title} numberOfLines={1}>
              {currentPath.split('/').slice(-2, -1)[0] || 'Files'}
            </Text>
          ) : (
            <Text style={Typography.Title}>File Manager</Text>
          )}
        </View>
        <View style={styles.topBarRight}>
          {!showSelection && !showSearch && (
            <GlassCircle
              onPress={() => {
                setShowSearch(true);
                setSearchText('');
              }}
            >
              <MaterialIcons name="search" size={24} color={Colors.light.ink} />
            </GlassCircle>
          )}
          {!showSelection && !showSearch && (
            <GlassCircle onPress={() => setShowSortMenu(true)}>
              <MaterialIcons name="sort" size={24} color={Colors.light.ink} />
            </GlassCircle>
          )}
          {showSelection && (
            <GlassCircle tint={Candy.Tomato} onPress={() => {}}>
              <MaterialIcons name="delete" size={24} color="#FFFFFF" />
            </GlassCircle>
          )}
        </View>
      </View>

      {/* Search Bar */}
      {(showSearch || searchQuery) && (
        <View style={styles.searchBar}>
          <GlassCircle onPress={() => { setShowSearch(false); setSearchQuery(''); setSearchText(''); }}>
            <MaterialIcons name="arrow-back" size={24} color={Colors.light.ink} />
          </GlassCircle>
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={(text) => { setSearchText(text); search(text); }}
            placeholder="Search..."
            placeholderTextColor={Colors.light.inkFaint}
            autoFocus
          />
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Candy.Sky} />
          </View>
        ) : items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons
              name={searchQuery ? "search-off" : "folder-open"}
              size={64}
              color={Colors.light.inkFaint}
            />
            <Text style={[Typography.Headline, { color: Colors.light.inkSoft, marginTop: Spacing.lg }]}>
              {searchQuery ? 'No results found' : 'This folder is empty'}
            </Text>
            <Text style={[Typography.Body, { color: Colors.light.inkFaint, marginTop: Spacing.xs }]}>
              {searchQuery ? 'Try a different search term' : 'Tap + to create a new file or folder'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => item.path}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => { setRefreshing(true); loadDirectory(currentPath); }}
                colors={[Candy.Sky]}
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <MaterialIcons name="folder-open" size={64} color={Colors.light.inkFaint} />
                <Text style={[Typography.Headline, { color: Colors.light.inkSoft, marginTop: Spacing.lg }]}>
                  This folder is empty
                </Text>
              </View>
            }
          />
        )}
      </View>

      {/* Selection Bar */}
      {showSelection && (
        <View style={styles.selectionBar}>
          <GlassPill onPress={selectAll}>
            {selectedItems.size === items.length ? 'Deselect all' : 'Select all'}
          </GlassPill>
          <View style={styles.selectionActions}>
            <GlassPill tint={Candy.Sky} onPress={() => Haptics.impactAsync(Feel.Confirm)}>
              Copy
            </GlassPill>
            <GlassPill tint={Candy.Mint} onPress={() => Haptics.impactAsync(Feel.Confirm)}>
              Move
            </GlassPill>
            <GlassPill tint={Candy.Tomato} onPress={() => Haptics.impactAsync(Feel.Reject)}>
              Delete
            </GlassPill>
          </View>
        </View>
      )}

      {/* Sort Menu */}
      {showSortMenu && (
        <Modal transparent visible={showSortMenu} onRequestClose={() => setShowSortMenu(false)}>
          <TouchableOpacity onPress={() => setShowSortMenu(false)} style={styles.modalOverlay}>
            <View style={styles.sortMenu}>
              {(['name', 'size', 'date', 'type'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => handleSortChange(type)}
                  style={styles.sortMenuItem}
                >
                  <Text style={[
                    Typography.BodyStrong,
                    sortType === type && { color: Candy.Sky }
                  ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                  {sortType === type && (
                    <MaterialIcons name="check" size={20} color={Candy.Sky} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: Platform.OS === 'ios' ? 44 : Spacing.md,
    paddingBottom: Spacing.md,
    height: Platform.OS === 'ios' ? 100 : 56,
    ...washPanel(),
  },
  topBarLeft: { width: 44 },
  topBarCenter: { flex: 1, alignItems: 'center' },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    ...washPanel(),
  },
  searchInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
    backgroundColor: Colors.light.glassFrost,
    color: Colors.light.ink,
    fontSize: 17,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxl,
  },
  listContent: {
    padding: Spacing.md,
    paddingBottom: 100,
  },
  selectionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    ...washPanel({ borderRadius: 0 }),
    borderTopWidth: 1,
    borderTopColor: Colors.light.separator,
  },
  selectionActions: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  sortMenu: {
    ...washPanel({ borderRadius: BorderRadius.lg }),
    padding: Spacing.xs,
    margin: Spacing.md,
    marginBottom: Platform.OS === 'ios' ? 34 : Spacing.md,
  },
  sortMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
});

export default FileBrowserScreen;