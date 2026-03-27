/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResultView } from './components/ResultView';
import { HowItWorks } from './components/HowItWorks';
import { RecentRecords } from './components/RecentRecords';
import { HistoryView } from './components/HistoryView';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { AppState, IdentifyResponse, RecentRecord } from './types';
import { identifyFlower } from './services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from './lib/supabase';

const FALLBACK_RECORDS: RecentRecord[] = [
  {
    id: '1',
    name: '向日葵',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=800',
    date: '2024-05-20'
  }
];

export default function App() {
  const [state, setState] = useState<AppState>('home');
  const [flowerInfo, setFlowerInfo] = useState<IdentifyResponse | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [recentRecords, setRecentRecords] = useState<RecentRecord[]>(FALLBACK_RECORDS);

  React.useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchRecords(session.user.id);
      }
    });

    // Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchRecords(session.user.id);
      } else {
        setRecentRecords(FALLBACK_RECORDS);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchRecords = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('records')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(4);

      if (error) throw error;

      if (data && data.length > 0) {
        const formattedRecords = data.map(record => ({
          id: record.id,
          name: record.name,
          image: record.image_url,
          date: record.created_at ? new Date(record.created_at).toISOString().split('T')[0] : '未知',
          scientificName: record.scientific_name,
          description: record.description,
          family: record.family,
          bloomTime: record.bloom_time,
          water: record.water,
          light: record.light
        }));
        setRecentRecords(formattedRecords);
      }
    } catch (error) {
      console.error('Error fetching records:', error);
    }
  };

  const handleImageUpload = async (base64: string) => {
    setIsLoading(true);
    try {
      const info = await identifyFlower(base64);
      setFlowerInfo(info);
      setState('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Save to Supabase if logged in
      if (user && info && info.flowers && info.flowers.length > 0) {
        const recordsToInsert = info.flowers.map(flower => ({
          user_id: user.id,
          name: flower.name,
          image_url: info.image,
          scientific_name: flower.scientificName,
          description: flower.description,
          family: flower.care.family,
          bloom_time: flower.care.bloomTime,
          water: flower.care.water,
          light: flower.care.light
        }));
        await supabase.from('records').insert(recordsToInsert);
        // Refresh list
        fetchRecords(user.id);
      }

    } catch (error) {
      console.error('Identification failed:', error);
      alert('识别失败，请重试。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecordClick = (record: RecentRecord) => {
    setFlowerInfo({
      image: record.image,
      flowers: [{
        name: record.name,
        scientificName: record.scientificName || '',
        description: record.description || '',
        confidence: 1, // fallback
        care: {
          family: record.family || '未知',
          bloomTime: record.bloomTime || '未知',
          water: record.water || '未知',
          light: record.light || '未知'
        }
      }]
    });
    setState('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setState('home');
    setFlowerInfo(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewHistory = () => {
    setState('history');
    setFlowerInfo(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        user={user}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogoutClick={async () => { await supabase.auth.signOut(); window.location.reload(); }}
        onHomeClick={handleBackToHome}
        onHistoryClick={handleViewHistory}
      />

      <main>
        <AnimatePresence mode="wait">
          {state === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero onImageUpload={handleImageUpload} isLoading={isLoading} />
              <HowItWorks />
              <RecentRecords records={recentRecords} onViewAll={handleViewHistory} onRecordClick={handleRecordClick} />
            </motion.div>
          ) : flowerInfo ? (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ResultView data={flowerInfo} onBack={handleBackToHome} />
            </motion.div>
          ) : state === 'history' ? (
            <motion.div
              key="history"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HistoryView user={user} onBack={handleBackToHome} onRecordClick={handleRecordClick} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      <Footer />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}

