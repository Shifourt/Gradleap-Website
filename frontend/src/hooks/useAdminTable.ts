import { useState, useEffect, useCallback } from 'react';
import { useNotification } from '../components/NotificationContext';
import { useConfirm } from '../context/ConfirmContext';

interface UseAdminTableOptions<T> {
  fetchItems: () => Promise<T[]>;
  createItem?: (data: any) => Promise<T>;
  updateItem?: (id: string | number, data: any) => Promise<T>;
  deleteItem?: (id: string | number) => Promise<void>;
  itemName?: string;
}

export function useAdminTable<T extends { id: string | number; name?: string; title?: string }>({
  fetchItems,
  createItem,
  updateItem,
  deleteItem,
  itemName = 'Item'
}: UseAdminTableOptions<T>) {
  const { showNotification } = useNotification();
  const { confirm } = useConfirm();
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  
  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  
  // Action State
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchItems();
      setItems(data);
    } catch (error) {
      console.error(`Failed to fetch ${itemName}:`, error);
      showNotification(`Failed to fetch ${itemName.toLowerCase()}s`, "error");
    } finally {
      setLoading(false);
    }
  }, [fetchItems, itemName, showNotification]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleAdd = () => {
    setSelectedItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: T) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (item: T) => {
    if (!deleteItem) return;
    
    const label = item.name || item.title || itemName;
    const ok = await confirm({
      title: `Delete ${itemName}`,
      description: `Permanently delete "${label}"? This action cannot be undone.`
    });

    if (ok) {
        setIsDeleting(true);
        try {
            await deleteItem(item.id);
            setItems(prev => prev.filter(i => i.id !== item.id));
            showNotification(`${itemName} deleted successfully`, "success");
        } catch (error) {
            console.error(`Failed to delete ${itemName}:`, error);
            showNotification(`Failed to delete ${itemName.toLowerCase()}`, "error");
        } finally {
            setIsDeleting(false);
        }
    }
  };

  const handleFormSubmit = async (data: any) => {
    if (!createItem || !updateItem) return;
    
    setIsSaving(true);
    try {
      if (selectedItem?.id) {
        const updated = await updateItem(selectedItem.id, data);
        setItems(prev => prev.map(item => item.id === selectedItem.id ? updated : item));
        showNotification(`${itemName} updated successfully`, "success");
      } else {
        const created = await createItem(data);
        setItems(prev => [created, ...prev]);
        showNotification(`${itemName} created successfully`, "success");
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error(`Failed to save ${itemName}:`, error);
      showNotification(`Failed to save ${itemName.toLowerCase()}`, "error");
    } finally {
      setIsSaving(false);
    }
  };

  return {
    items,
    setItems,
    loading,
    isModalOpen,
    setIsModalOpen,
    selectedItem,
    setSelectedItem,
    isSaving,
    isDeleting,
    handleAdd,
    handleEdit,
    handleDeleteClick,
    handleFormSubmit,
    refresh: fetchAll
  };
}
