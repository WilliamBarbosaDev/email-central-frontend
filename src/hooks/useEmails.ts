import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import type { Email } from '@/types/email';

export const useEmails = () => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEmails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:3000/emails');
      const data = response.data;
      let rawEmails: any[] = [];

      if (Array.isArray(data)) {
        rawEmails = data;
      } else if (data && Array.isArray(data.emails)) {
        rawEmails = data.emails;
      }

    const normalizedEmails: Email[] = rawEmails.map((e: any, index: number) => ({
        id: e.uid || `temp-${index}-${Date.now()}`,
        sender: e.from || 'Unknown Sender',
        subject: e.subject || '(No Subject)',
        date: e.date || new Date().toISOString(),
        read: !!e.read,
        content: e.body || '',
        avatar: e.from ? e.from.split('@')[0].substring(0, 2).toUpperCase() : '??'
    }));
    
    console.log('Normalized Emails:', normalizedEmails);
    setEmails(normalizedEmails);
    } catch (err) {
      console.error('Error fetching emails:', err);
      setError('Failed to load emails. Make sure the API is running at http://localhost:3000/emails');
      
      // Mock data for development if API is not available
      if (import.meta.env.DEV) {
        setEmails([
          {
            id: 1,
            sender: 'Claudio Ribeiro',
            subject: 'Revisão do Contrato de Parceria - Vibe Coding',
            date: new Date().toISOString(),
            read: false,
            content: 'Olá, segue a revisão do contrato para sua análise final.',
            avatar: 'CR'
          },
          {
            id: 2,
            sender: 'Marketing Hub',
            subject: 'Seu relatório semanal de performance está pronto',
            date: new Date(Date.now() - 3600000).toISOString(),
            read: true,
            content: 'O crescimento da sua campanha aumentou 25% na última semana.',
            avatar: 'MH'
          },
          {
            id: 3,
            sender: 'Suporte Linear',
            subject: 'Novas funcionalidades: Ciclos e Projetos',
            date: new Date(Date.now() - 86400000).toISOString(),
            read: true,
            content: 'Lançamos novas formas de organizar seu trabalho no Linear.',
            avatar: 'SL'
          }
        ]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]);

  return { emails, loading, error, refresh: fetchEmails };
};
