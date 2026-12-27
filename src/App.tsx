/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {LandingScreen, type VisitorDetails} from './components/LandingScreen';
import {StoryView, type SavedResponse} from './components/StoryView';
import {logResponseToSheet} from './lib/sheetLogger';

const VISITOR_STORAGE_KEY = 'for_maria_anthony_visitor';
const RESPONSE_STORAGE_KEY = 'for_maria_anthony_response';

function readStoredVisitor(): VisitorDetails | null {
  try {
    const raw = localStorage.getItem(VISITOR_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<VisitorDetails>;
    if (
      typeof parsed.name === 'string' &&
      typeof parsed.email === 'string' &&
      typeof parsed.phone === 'string'
    ) {
      return {
        name: parsed.name,
        email: parsed.email,
        phone: parsed.phone,
        enteredAt: parsed.enteredAt ?? '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function readStoredResponse(): SavedResponse | null {
  try {
    const raw = localStorage.getItem(RESPONSE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedResponse>;
    if (
      (parsed.key === 'yes' ||
        parsed.key === 'friends' ||
        parsed.key === 'time' ||
        parsed.key === 'committed') &&
      typeof parsed.label === 'string'
    ) {
      return {
        key: parsed.key,
        label: parsed.label,
        respondedAt: parsed.respondedAt ?? '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [view, setView] = useState<'landing' | 'story'>('landing');
  const [visitor, setVisitor] = useState<VisitorDetails | null>(() =>
    readStoredVisitor(),
  );
  const [savedResponse, setSavedResponse] = useState<SavedResponse | null>(() =>
    readStoredResponse(),
  );

  useEffect(() => {
    document.title = view === 'landing' ? 'Before we begin' : 'For Dolly';
  }, [view]);

  const handleContinue = (details: VisitorDetails) => {
    setVisitor(details);
    try {
      localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(details));
      sessionStorage.setItem('signedIn', 'true');
      sessionStorage.setItem('visitorName', details.name);
    } catch {
      // Ignore storage quota errors
    }
    setView('story');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleSaveResponse = (response: SavedResponse) => {
    setSavedResponse(response);
    try {
      localStorage.setItem(RESPONSE_STORAGE_KEY, JSON.stringify(response));
    } catch {
      // Ignore storage quota errors
    }
    void logResponseToSheet({
      name: visitor?.name ?? sessionStorage.getItem('visitorName') ?? '',
      option: response.label,
    });
  };

  const handleClearResponse = () => {
    setSavedResponse(null);
    try {
      localStorage.removeItem(RESPONSE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleReturnToLanding = () => {
    setView('landing');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  if (view === 'story') {
    return (
      <StoryView
        savedResponse={savedResponse}
        onSaveResponse={handleSaveResponse}
        onClearResponse={handleClearResponse}
        onReturnToLanding={handleReturnToLanding}
      />
    );
  }

  return (
    <LandingScreen initialVisitor={visitor} onContinue={handleContinue} />
  );
}
