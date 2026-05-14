import { useEffect, useRef } from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { supabase } from '../lib/supabase';

export const useAutosave = (data: any) => {
  const { id, setIsSaving, setLastSaved } = useResumeStore();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!id || !supabase) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(async () => {
      setIsSaving(true);
      try {
        const { error } = await supabase
          .from('resumes')
          .update({ 
            data: data,
            updated_at: new Date().toISOString() 
          })
          .eq('id', id);

        if (!error) {
          setLastSaved(new Date());
        }
      } catch (err) {
        console.error('Autosave failed:', err);
      } finally {
        setIsSaving(false);
      }
    }, 2000); // 2 second debounce for autosave

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [data, id, setIsSaving, setLastSaved]);
};
